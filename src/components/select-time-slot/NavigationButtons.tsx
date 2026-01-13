
import { Button } from '@/components/ui/button.tsx'
import SafeIcon from '@/components/common/SafeIcon'

interface NavigationButtonsProps {
  onBack: () => void
  onCancel: () => void
  onNext: () => void
  isNextDisabled?: boolean
  nextLabel?: string
}

export default function NavigationButtons({
  onBack,
  onCancel,
  onNext,
  isNextDisabled = false,
  nextLabel = 'Next',
}: NavigationButtonsProps) {
  return (
    <div className="mt-12 pt-8 border-t border-border">
      <div className="flex flex-col sm:flex-row gap-4 justify-between">
        <div className="flex gap-3">
          <Button
            variant="outline"
            onClick={onBack}
            className="flex items-center space-x-2"
          >
            <SafeIcon name="ChevronLeft" className="h-4 w-4" />
            <span>Back</span>
          </Button>
          <Button
            variant="ghost"
            onClick={onCancel}
            className="flex items-center space-x-2"
          >
            <SafeIcon name="X" className="h-4 w-4" />
            <span>Cancel</span>
          </Button>
        </div>

        <Button
          onClick={onNext}
          disabled={isNextDisabled}
          size="lg"
          className="flex items-center space-x-2"
        >
          <span>{nextLabel}</span>
          <SafeIcon name="ChevronRight" className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}
