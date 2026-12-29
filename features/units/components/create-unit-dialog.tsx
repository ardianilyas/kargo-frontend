"use client";

import { useState } from "react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { UnitForm } from "./unit-form";
import { useCreateUnit } from "../hooks/use-create-unit";
import { CreateUnitInput } from "../schemas/unit.schema";
import { PlusIcon } from "lucide-react";

export const CreateUnitDialog = () => {
  const [open, setOpen] = useState(false);

  const { mutateAsync, isPending } = useCreateUnit();

  const handleCreate = async (values: CreateUnitInput) => {
    await mutateAsync(values);
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={
        <Button className="w-fit">
          <PlusIcon />
          Add Unit
        </Button>
      }/>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create Unit</DialogTitle>
          <DialogDescription>
            Add a new measurement unit to your warehouse.
          </DialogDescription>
        </DialogHeader>

        <UnitForm
          onSubmit={handleCreate}
          isPending={isPending}
          />
      </DialogContent>
    </Dialog>
  );
};
