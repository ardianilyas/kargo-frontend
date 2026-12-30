
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import axios from "axios";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

import {
  CreateSupplierInput,
  createSupplierSchema,
} from "../schemas/supplier.schema";

interface SupplierFormProps {
  onSubmit: (values: CreateSupplierInput) => Promise<void>;
  isPending?: boolean;
  defaultValues?: CreateSupplierInput;
  submitLabel?: string;
}

export const SupplierForm = ({
  onSubmit,
  isPending = false,
  defaultValues,
  submitLabel = "Create Supplier",
}: SupplierFormProps) => {
  const form = useForm<CreateSupplierInput>({
    resolver: zodResolver(createSupplierSchema),
    defaultValues: defaultValues ?? {
      name: "",
      contactPerson: "",
      phone: "",
      email: "",
      address: "",
    },
  });

  const handleSubmit = async (values: CreateSupplierInput) => {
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
                Supplier Name
              </FieldLabel>

              <Input
                {...field}
                id={field.name}
                placeholder="e.g. PT Sumber Makmur"
                aria-invalid={fieldState.invalid}
                autoComplete="organization"
                />

              {fieldState.invalid && (
              <FieldError errors={[fieldState.error]} />
            )}
            </Field>
          )}
          />

        <Controller
          name="contactPerson"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={field.name}>
                Contact Person
              </FieldLabel>

              <Input
                {...field}
                id={field.name}
                placeholder="e.g. Budi Santoso"
                aria-invalid={fieldState.invalid}
                autoComplete="name"
                />

              {fieldState.invalid && (
              <FieldError errors={[fieldState.error]} />
            )}
            </Field>
          )}
          />

        <Controller
          name="phone"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={field.name}>
                Phone Number
              </FieldLabel>

              <Input
                {...field}
                id={field.name}
                type="tel"
                placeholder="e.g. 081234567890"
                aria-invalid={fieldState.invalid}
                autoComplete="tel"
                />

              {fieldState.invalid && (
              <FieldError errors={[fieldState.error]} />
            )}
            </Field>
          )}
          />

        <Controller
          name="email"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={field.name}>
                Email
              </FieldLabel>

              <Input
                {...field}
                id={field.name}
                type="email"
                placeholder="e.g. supplier@example.com"
                aria-invalid={fieldState.invalid}
                autoComplete="email"
                />

              {fieldState.invalid && (
              <FieldError errors={[fieldState.error]} />
            )}
            </Field>
          )}
          />

        <Controller
          name="address"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={field.name}>
                Address
              </FieldLabel>

              <Textarea
                {...field}
                id={field.name}
                placeholder="Enter supplier address"
                aria-invalid={fieldState.invalid}
                autoComplete="street-address"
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
