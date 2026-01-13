
'use client'

import { Input } from '@/components/ui/input.tsx'
import { Label } from '@/components/ui/label.tsx'
import { Button } from '@/components/ui/button.tsx'
import SafeIcon from '@/components/common/SafeIcon'

interface Break {
  start: string
  end: string
}

interface DailyHoursEditorProps {
  day: string
  startTime: string
  endTime: string
  breaks: Break[]
  isClosed: boolean
  onStartTimeChange: (time: string) => void
  onEndTimeChange: (time: string) => void
  onBreakAdd: () => void
  onBreakChange: (index: number, field: 'start' | 'end', value: string) => void
  onBreakRemove: (index: number) => void
}

export default function DailyHoursEditor({
  day,
  startTime,
  endTime,
  breaks,
  isClosed,
  onStartTimeChange,
  onEndTimeChange,
  onBreakAdd,
  onBreakChange,
  onBreakRemove,
}: DailyHoursEditorProps) {
  if (isClosed) {
    return (
      <div className="p-4 bg-muted/50 rounded-lg text-center">
        <p className="text-sm text-muted-foreground">{day} - Closed</p>
      </div>
    )
  }

  return (
    <div className="space-y-4 p-4 bg-muted/30 rounded-lg">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor={`start-${day}`} className="text-sm font-medium">
            Opening Time
          </Label>
          <Input
            id={`start-${day}`}
            type="time"
            value={startTime}
            onChange={(e: { target: { value: string } }) => onStartTimeChange(e.target.value)}
            className="focus-ring"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor={`end-${day}`} className="text-sm font-medium">
            Closing Time
          </Label>
          <Input
            id={`end-${day}`}
            type="time"
            value={endTime}
            onChange={(e: { target: { value: string } }) => onEndTimeChange(e.target.value)}
            className="focus-ring"
          />
        </div>
      </div>

      {/* Breaks */}
      <div className="space-y-2 pt-2 border-t border-border">
        <div className="flex items-center justify-between">
          <Label className="text-sm font-medium">Breaks</Label>
          <Button
            size="sm"
            variant="outline"
            onClick={onBreakAdd}
            className="h-8"
          >
            <SafeIcon name="Plus" className="h-3 w-3 mr-1" />
            Add
          </Button>
        </div>

        {breaks.length > 0 ? (
          <div className="space-y-2">
            {breaks.map((breakItem, index) => (
              <div key={index} className="flex items-end gap-2">
                <Input
                  type="time"
                  value={breakItem.start}
                  onChange={(e: { target: { value: string } }) => onBreakChange(index, 'start', e.target.value)}
                  className="h-8 text-sm focus-ring"
                  placeholder="Start"
                />
                <span className="text-muted-foreground">-</span>
                <Input
                  type="time"
                  value={breakItem.end}
                  onChange={(e: { target: { value: string } }) => onBreakChange(index, 'end', e.target.value)}
                  className="h-8 text-sm focus-ring"
                  placeholder="End"
                />
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => onBreakRemove(index)}
                  className="h-8 text-destructive hover:text-destructive hover:bg-destructive/10"
                >
                  <SafeIcon name="X" className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-xs text-muted-foreground italic">No breaks</p>
        )}
      </div>
    </div>
  )
}
