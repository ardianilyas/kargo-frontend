"use client";

import { Button } from "@/components/ui/button";
import { PaginationMeta } from "@/shared/types/pagination.type";
import { ChevronLeft, ChevronRight } from "lucide-react";

type Props = {
  pagination?: PaginationMeta;
  onPageChangeAction: (page: number) => void;
};

export default function Pagination({
  pagination,
  onPageChangeAction,
}: Props) {
  if (!pagination) return null;

  return (
    <div className="flex items-center justify-end my-3">
      <div className="flex items-center gap-2">
        <Button
          variant="secondary"
          disabled={!pagination.prevPage}
          onClick={() => onPageChangeAction(pagination.prevPage!)}
          >
          <ChevronLeft />
        </Button>

        <p>
          <strong>{pagination.currentPage}</strong> / {pagination.totalPages}
        </p>

        <Button
          variant="secondary"
          disabled={!pagination.nextPage}
          onClick={() => onPageChangeAction(pagination.nextPage!)}
          >
          <ChevronRight />
        </Button>
      </div>
    </div>
  );
}
