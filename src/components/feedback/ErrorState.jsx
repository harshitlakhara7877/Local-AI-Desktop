import { cn } from '@/utils/cn'
import { Button } from '@/components/ui'

export function ErrorState({ title, message, action, onRetry, className }) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center gap-3 px-6 py-12 text-center',
        className,
      )}
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-error/10 text-error">
        <span className="text-xl">!</span>
      </div>
      <h3 className="text-sm font-medium text-foreground">{title}</h3>
      <p className="max-w-sm text-sm text-muted-foreground">{message}</p>
      {onRetry && (
        <Button variant="secondary" size="sm" onClick={onRetry}>
          {action ?? 'Try again'}
        </Button>
      )}
    </div>
  )
}
