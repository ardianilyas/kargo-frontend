import { Suspense } from "react"
import { ErrorContent } from "./error-content"

type Props = {
  searchParams: Promise<{
    status?: string
    message?: string
  }>
}

function ErrorFallback() {
  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <p className="text-muted-foreground">
        Preparing error details...
      </p>
    </main>
  )
}

export default function ErrorPage({ searchParams }: Props) {
  return (
    <Suspense fallback={<ErrorFallback />}>
      <ErrorContent searchParams={searchParams} />
    </Suspense>
  )
}
