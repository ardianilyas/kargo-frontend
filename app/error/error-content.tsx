import Link from "next/link"
import { Button } from "@/components/ui/button"

type Props = {
  searchParams: Promise<{
    status?: string
    message?: string
  }>
}

export async function ErrorContent({ searchParams }: Props) {
  const params = await searchParams

  const status = Number(params.status)

  const allowedStatus = [403, 404].includes(status)
    ? status
    : 500

  const message =
    params.message || "Something went wrong. Please try again."

  const titles: Record<number, string> = {
    403: "Access Forbidden",
    404: "Page Not Found",
    500: "Internal Server Error",
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 p-6 text-center">
      <p className="text-7xl font-bold">{allowedStatus}</p>

      <h1 className="text-2xl font-semibold">
        {titles[allowedStatus]}
      </h1>

      <p className="max-w-md text-muted-foreground">
        {message}
      </p>

      <Button>
        <Link href="/dashboard">
          Back to Dashboard
        </Link>
      </Button>
    </main>
  )
}
