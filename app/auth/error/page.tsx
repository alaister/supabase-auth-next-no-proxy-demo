import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Suspense } from 'react'

async function ErrorDisplay({
  errorPromise,
}: {
  errorPromise: Promise<string>
}) {
  const errorMessage = await errorPromise

  return (
    <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm">
        <div className="flex flex-col gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">
                Sorry, something went wrong.
              </CardTitle>
            </CardHeader>
            <CardContent>
              {errorMessage ? (
                <p className="text-sm text-muted-foreground">
                  Code error: {errorMessage}
                </p>
              ) : (
                <p className="text-sm text-muted-foreground">
                  An unspecified error occurred.
                </p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ error: string }>
}) {
  const errorPromise = searchParams.then((params) => params.error)
  return (
    <Suspense>
      <ErrorDisplay errorPromise={errorPromise} />
    </Suspense>
  )
}
