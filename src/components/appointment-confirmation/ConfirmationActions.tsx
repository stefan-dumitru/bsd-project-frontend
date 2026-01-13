
import { Button } from '@/components/ui/button.tsx'
import SafeIcon from '@/components/common/SafeIcon'

interface ConfirmationActionsProps {
  onConfirm: () => void
  onCancel: () => void
  isConfirming?: boolean
}

export default function ConfirmationActions({
  onConfirm,
  onCancel,
  isConfirming = false,
}: ConfirmationActionsProps) {
  return (
    <div className="flex flex-col sm:flex-row gap-3 justify-center">
      <Button
        variant="outline"
        onClick={onCancel}
        disabled={isConfirming}
        className="sm:order-1"
      >
        <SafeIcon name="X" className="h-4 w-4 mr-2" />
        Cancel
      </Button>
      <Button
        onClick={onConfirm}
        disabled={isConfirming}
        className="sm:order-2 bg-primary hover:bg-primary/90"
      >
        {isConfirming ? (
          <>
            <SafeIcon name="Loader2" className="h-4 w-4 mr-2 animate-spin" />
            Confirming...
          </>
        ) : (
          <>
            <SafeIcon name="Check" className="h-4 w-4 mr-2" />
            Confirm Appointment
          </>
        )}
      </Button>
    </div>
  )
}
