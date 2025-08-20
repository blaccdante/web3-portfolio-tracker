interface LoadingSkeletonProps {
  className?: string
}

export function LoadingSkeleton({ className = "" }: LoadingSkeletonProps) {
  return (
    <div className={`animate-pulse bg-muted rounded ${className}`} />
  )
}

export function TokenCardSkeleton() {
  return (
    <div className="bg-card border border-border rounded-lg p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <LoadingSkeleton className="w-10 h-10 rounded-full" />
          <div className="space-y-2">
            <LoadingSkeleton className="h-4 w-16" />
            <LoadingSkeleton className="h-3 w-24" />
          </div>
        </div>
        <div className="text-right space-y-2">
          <LoadingSkeleton className="h-5 w-20" />
          <LoadingSkeleton className="h-3 w-16" />
        </div>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-4">
        <div className="space-y-1">
          <LoadingSkeleton className="h-3 w-12" />
          <LoadingSkeleton className="h-4 w-20" />
        </div>
        <div className="space-y-1">
          <LoadingSkeleton className="h-3 w-8" />
          <LoadingSkeleton className="h-4 w-16" />
        </div>
      </div>
    </div>
  )
}
