import { Badge } from "@/components/ui/badge";

type ProductStatusBadgeProps = {
  isActive: boolean;
}

export default function ProductStatusBadge({ isActive }: ProductStatusBadgeProps) {
  return (
    <>
      {isActive ? (
        <Badge className="bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-300">
          Active
        </Badge>
      ) : (
        <Badge className="bg-red-50 text-red-700 dark:bg-red-950 dark:text-red-300">
          Inactive
        </Badge>
      )}
    </>
  )
}
