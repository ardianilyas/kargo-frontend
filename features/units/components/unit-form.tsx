"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";

import {
  CreateUnitInput,
  createUnitSchema,
} from "../schemas/unit.schema";
import axios from "axios";
import { toast } from "sonner";

interface UnitFormProps {
  onSubmit: (values: CreateUnitInput) => Promise<void>;
  isPending?: boolean;
  defaultValues?: CreateUnitInput;
  submitLabel?: string;
}

export const UnitForm = ({
  onSubmit,
  isPending = false,
  defaultValues,
  submitLabel = "Create Unit",
}: UnitFormProps) => {
  const form = useForm<CreateUnitInput>({
    resolver: zodResolver(createUnitSchema),
    defaultValues: defaultValues ?? {
      name: "",
      abbreviation: "",
    },
  });

  const handleSubmit = async (values: CreateUnitInput) => {
    try {
      await onSubmit(values);
      form.reset();
    } catch (e) {
      if (axios.isAxiosError(e) && e.response?.status === 409) {
        toast.error(e.response?.data.message);
      }
      throw e;
    }
  };

  return (
    <form onSubmit={form.handleSubmit(handleSubmit)}>
      <FieldGroup className="gap-4">
        <Controller
          name="name"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={field.name}>
                Unit Name
              </FieldLabel>

              <Input
                {...field}
                id={field.name}
                placeholder="e.g. Kilogram"
                aria-invalid={fieldState.invalid}
                autoComplete="off"
                />

              {fieldState.invalid && (
              <FieldError errors={[fieldState.error]} />
            )}
            </Field>
          )}
          />

        <Controller
          name="abbreviation"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={field.name}>
                Abbreviation
              </FieldLabel>

              <Input
                {...field}
                id={field.name}
                placeholder="e.g. kg"
                aria-invalid={fieldState.invalid}
                autoComplete="off"
                />

              {fieldState.invalid && (
              <FieldError errors={[fieldState.error]} />
            )}
            </Field>
          )}
          />

        <Button
          type="submit"
          className="w-full"
          disabled={isPending}
          >
          {isPending ? "Saving..." : submitLabel}
        </Button>
      </FieldGroup>
    </form>
  );
};
