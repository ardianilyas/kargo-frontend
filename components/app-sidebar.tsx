"use client"

import * as React from "react"
import { NavMain } from "@/components/nav-main"
import { NavUser } from "@/components/nav-user"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { LayoutDashboardIcon, HandTruckIcon, Ruler, Tag, Package, Truck } from "lucide-react"
import { useAuthStore } from "@/stores/auth.store"
import { useMemo } from "react"
import { usePathname } from "next/navigation"
import { isActiveRoute } from "@/shared/lib/is-active-route"
import { Role } from "@/shared/types/user-role.type"

type NavItem = {
  title: string
  url: string
  icon: React.ReactNode
  allowedRoles?: Role[]
}

const navMain: NavItem[] = [
  { title: "Dashboard", url: "/dashboard", icon: <LayoutDashboardIcon /> },
  { title: "Units", url: "/dashboard/units", icon: <Ruler />, allowedRoles: ["admin", "staff"] },
  { title: "Category", url: "/dashboard/categories", icon: <Tag />, allowedRoles: ["admin", "staff"] },
  { title: "Products", url: "/dashboard/products", icon: <Package />, allowedRoles: ["admin", "staff"] },
  { title: "Suppliers", url: "/dashboard/suppliers", icon: <Truck />, allowedRoles: ["admin", "staff"] },
]

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const pathname = usePathname();;
  const user = useAuthStore((state) => state.user);
  const role = user?.role as Role;

  const items = useMemo(
    () =>
      navMain
      .filter(
        (item) =>
          !item.allowedRoles ||
          (role && item.allowedRoles.includes(role))
      )
      .map((item) => ({
        ...item,
        isActive: isActiveRoute(pathname, item.url),
      })),
    [role, pathname]
  )

  return (
    <Sidebar collapsible="offcanvas" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              className="data-[slot=sidebar-menu-button]:p-1.5!"
              render={<a href="#" />}
            >
              <HandTruckIcon className="size-5!" />
              <span className="text-base font-semibold">Kargo</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={items} />
      </SidebarContent>
      <SidebarFooter>
        { user && <NavUser user={user} /> }
      </SidebarFooter>
    </Sidebar>
  )
}
