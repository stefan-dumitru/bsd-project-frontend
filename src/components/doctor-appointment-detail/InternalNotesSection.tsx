
import { useState } from 'react'
import { Button } from '@/components/ui/button.tsx'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card.tsx'
import { Textarea } from '@/components/ui/textarea.tsx'
import SafeIcon from '@/components/common/SafeIcon'

interface InternalNotesSectionProps {
  notes: string
  onNotesChange: (notes: string) => void
  onSave: () => Promise<void>
  isSaving: boolean
}

export default function InternalNotesSection({
  notes,
  onNotesChange,
  onSave,
  isSaving
}: InternalNotesSectionProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [hasChanges, setHasChanges] = useState(false)

  const handleNotesChange = (value: string) => {
    onNotesChange(value)
    setHasChanges(true)
  }

  const handleSave = async () => {
    await onSave()
    setHasChanges(false)
    setIsEditing(false)
  }

  const handleCancel = () => {
    setIsEditing(false)
    setHasChanges(false)
  }

  return (
    <Card className="medical-card sticky top-24">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Internal Notes</span>
          <SafeIcon name="FileText" className="h-5 w-5 text-accent" />
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {!isEditing ? (
          <>
            <div className="bg-accent/5 rounded-lg p-4 border border-accent/10 min-h-[200px]">
              <p className="text-sm text-foreground leading-relaxed whitespace-pre-wrap">
                {notes || 'No internal notes yet. Click Edit to add notes.'}
              </p>
            </div>
            <Button
              variant="outline"
              className="w-full flex items-center justify-center gap-2"
              onClick={() => setIsEditing(true)}
            >
              <SafeIcon name="Edit2" className="h-4 w-4" />
              Edit Notes
            </Button>
          </>
        ) : (
          <>
            <Textarea
              value={notes}
              onChange={(e: { target: { value: string } }) => handleNotesChange(e.target.value)}
              placeholder="Add internal notes about this appointment..."
              className="min-h-[200px] resize-none"
            />
            <div className="flex gap-2">
              <Button
                variant="default"
                className="flex-1 flex items-center justify-center gap-2"
                onClick={handleSave}
                disabled={isSaving || !hasChanges}
              >
                {isSaving ? (
                  <>
                    <SafeIcon name="Loader2" className="h-4 w-4 animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <SafeIcon name="Save" className="h-4 w-4" />
                    Save
                  </>
                )}
              </Button>
              <Button
                variant="outline"
                className="flex-1"
                onClick={handleCancel}
                disabled={isSaving}
              >
                Cancel
              </Button>
            </div>
          </>
        )}

        {/* Info Box */}
        <div className="bg-muted/50 rounded-lg p-3 border border-border">
          <p className="text-xs text-muted-foreground flex items-start gap-2">
            <SafeIcon name="Info" className="h-4 w-4 mt-0.5 flex-shrink-0" />
            <span>Internal notes are only visible to clinic staff and will not be shared with the patient.</span>
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
