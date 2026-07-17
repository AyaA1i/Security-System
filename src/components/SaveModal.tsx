import { CircleCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface SaveModalProps {
  open: boolean
  onClose: () => void
}

export function SaveModal({ open, onClose }: SaveModalProps) {
  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      onClick={onClose}
    >
      <div
        className={cn(
          "flex w-full max-w-sm flex-col items-center gap-4 rounded-2xl bg-white p-8 text-center shadow-xl"
        )}
        onClick={(e) => e.stopPropagation()}
      >
        <CircleCheck className="h-12 w-12 text-emerald-500" />
        <h3 className="text-xl font-bold text-foreground">System Saved!</h3>
        <p className="text-sm text-muted-foreground">
          Your security system configuration has been saved. Come back anytime to pick up where you
          left off.
        </p>
        <Button
          onClick={onClose}
          className="mt-2 h-11 w-full rounded-xl bg-violet-600 text-base font-semibold hover:bg-violet-700"
        >
          Got it
        </Button>
      </div>
    </div>
  )
}
