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
import axios from "axios";
import { toast } from "sonner";
import { CreateCategoryInput, createCategorySchema } from "../schemas/category.schema";
import { Textarea } from "@/components/ui/textarea";

interface CategoryFormProps {
  onSubmit: (values: CreateCategoryInput) => Promise<void>;
  isPending?: boolean;
  defaultValues?: CreateCategoryInput;
  submitLabel?: string;
}

export const CategoryForm = ({
  onSubmit,
  isPending = false,
  defaultValues,
  submitLabel = "Create Category",
}: CategoryFormProps) => {
  const form = useForm<CreateCategoryInput>({
    resolver: zodResolver(createCategorySchema),
    defaultValues: defaultValues ?? {
      name: "",
      description: "",
    },
  });

  const handleSubmit = async (values: CreateCategoryInput) => {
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
                Name
              </FieldLabel>

              <Input
                {...field}
                id={field.name}
                placeholder="e.g. Snack"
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
          name="description"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={field.name}>
                Description
              </FieldLabel>

              <Textarea
                {...field}
                id={field.name}
                placeholder="e.g. Ready-to-sell packaged snacks, stored in a dry, cool area"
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

