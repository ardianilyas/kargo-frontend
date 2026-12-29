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
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { CreateProductInput, createProductSchema } from "../schemas/product.schema";
import { useGetCategories } from "../hooks/use-get-categories";
import { useGetUnits } from "../hooks/use-get-units";

interface ProductFormProps {
  onSubmit: (values: CreateProductInput) => Promise<void>;
  isPending?: boolean;
  defaultValues?: CreateProductInput;
  submitLabel?: string;
}

export const ProductForm = ({
  onSubmit,
  isPending = false,
  defaultValues,
  submitLabel = "Create Product",
}: ProductFormProps) => {
  const { data: categories } = useGetCategories();
  const { data: units } = useGetUnits();

  const form = useForm<CreateProductInput>({
    resolver: zodResolver(createProductSchema),
    defaultValues: defaultValues ?? {
      name: "",
      description: "",
      categoryId: "",
      unitId: "",
    },
  });

  const handleSubmit = async (values: CreateProductInput) => {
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
              <FieldLabel htmlFor={field.name}>Name</FieldLabel>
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
              <FieldLabel htmlFor={field.name}>Description</FieldLabel>
              <Textarea
                {...field}
                id={field.name}
                placeholder="e.g. Ready-to-sell packaged snacks"
                aria-invalid={fieldState.invalid}
                />
              {fieldState.invalid && (
              <FieldError errors={[fieldState.error]} />
            )}
            </Field>
          )}
          />

        {/* Category */}
        <Controller
          name="categoryId"
          control={form.control}
          render={({ field, fieldState }) => {
            const selectedCategory = categories?.find(
              (category) => category.id === field.value
            );

            return (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel>Category</FieldLabel>

                <Select
                  value={field.value}
                  onValueChange={field.onChange}
                  >
                  <SelectTrigger aria-invalid={fieldState.invalid}>
                    <SelectValue placeholder="Select category">
                      {selectedCategory?.name}
                    </SelectValue>
                  </SelectTrigger>

                  <SelectContent>
                    {categories?.map((category) => (
                    <SelectItem key={category.id} value={category.id}>
                      {category.name}
                    </SelectItem>
                  ))}
                  </SelectContent>
                </Select>

                {fieldState.invalid && (
                <FieldError errors={[fieldState.error]} />
              )}
              </Field>
            );
          }}
          />

        {/* Unit */}
        <Controller
          name="unitId"
          control={form.control}
          render={({ field, fieldState }) => {
            const selectedUnit = units?.find(
              (unit) => unit.id === field.value
            );

            return (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel>Unit</FieldLabel>

                <Select
                  value={field.value}
                  onValueChange={field.onChange}
                  >
                  <SelectTrigger aria-invalid={fieldState.invalid}>
                    <SelectValue placeholder="Select unit">
                      {selectedUnit?.name}
                    </SelectValue>
                  </SelectTrigger>

                  <SelectContent>
                    {units?.map((unit) => (
                    <SelectItem key={unit.id} value={unit.id}>
                      {unit.name}
                    </SelectItem>
                  ))}
                  </SelectContent>
                </Select>

                {fieldState.invalid && (
                <FieldError errors={[fieldState.error]} />
              )}
              </Field>
            );
          }}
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
