"use client";

import { useState } from "react";
import { MoreHorizontalIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Supplier } from "../types/supplier.type";
import EditSupplierDialog from "./edit-supplier-dialog";

interface SupplierActionsProps {
  supplier: Supplier;
}

export default function SupplierActions ({ supplier }: SupplierActionsProps) {
  const [editOpen, setEditOpen] = useState(false);

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              variant="ghost"
              size="icon"
              className="size-8"
              >
              <MoreHorizontalIcon />
              <span className="sr-only">Open menu</span>
            </Button>
          }
          />

        <DropdownMenuContent align="end">
          <DropdownMenuItem
            onClick={() => setEditOpen(true)}
            >
            Edit
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <EditSupplierDialog
        supplier={supplier}
        open={editOpen}
        onOpenChange={setEditOpen}
        />
    </>
  );
};
