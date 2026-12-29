"use client";

import { useState } from "react";
import { MoreHorizontalIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { Unit } from "../types/unit.types";
import { EditUnitDialog } from "./edit-unit-dialog";
import { DeleteUnitDialog } from "./delete-unit-dialog";

interface UnitActionsProps {
  unit: Unit;
}

export const UnitActions = ({ unit }: UnitActionsProps) => {
  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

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

          <DropdownMenuSeparator />

          <DropdownMenuItem variant="destructive" onClick={() => setDeleteOpen(true)}>
            Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <EditUnitDialog
        unit={unit}
        open={editOpen}
        onOpenChange={setEditOpen}
      />

      <DeleteUnitDialog
        unit={unit}
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
      />
    </>
  );
};
