
'use client'

import { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card.tsx'
import { Button } from '@/components/ui/button.tsx'
import { Input } from '@/components/ui/input.tsx'
import { Label } from '@/components/ui/label.tsx'
import { Switch } from '@/components/ui/switch.tsx'
import SafeIcon from '@/components/common/SafeIcon'
import DailyHoursEditor from './DailyHoursEditor'

interface DailyHours {
  day: string
  isClosed: boolean
  startTime: string
  endTime: string
  breaks: { start: string; end: string }[]
}

interface WeeklyScheduleEditorProps {
  schedule: DailyHours[]
  onScheduleChange: (schedule: DailyHours[]) => void
}

export default function WeeklyScheduleEditor({
  schedule,
  onScheduleChange,
}: WeeklyScheduleEditorProps) {
  const [expandedDay, setExpandedDay] = useState<string | null>(null)

  const handleDayToggle = (day: string, isClosed: boolean) => {
    const updated = schedule.map(d =>
      d.day === day ? { ...d, isClosed } : d
    )
    onScheduleChange(updated)
  }

  const handleTimeChange = (day: string, field: 'startTime' | 'endTime', value: string) => {
    const updated = schedule.map(d =>
      d.day === day ? { ...d, [field]: value } : d
    )
    onScheduleChange(updated)
  }

  const handleBreakAdd = (day: string) => {
    const updated = schedule.map(d => {
      if (d.day === day) {
        return {
          ...d,
          breaks: [...d.breaks, { start: '12:00', end: '13:00' }]
        }
      }
      return d
    })
    onScheduleChange(updated)
  }

  const handleBreakChange = (day: string, index: number, field: 'start' | 'end', value: string) => {
    const updated = schedule.map(d => {
      if (d.day === day) {
        const newBreaks = [...d.breaks]
        newBreaks[index] = { ...newBreaks[index], [field]: value }
        return { ...d, breaks: newBreaks }
      }
      return d
    })
    onScheduleChange(updated)
  }

  const handleBreakRemove = (day: string, index: number) => {
    const updated = schedule.map(d => {
      if (d.day === day) {
        return {
          ...d,
          breaks: d.breaks.filter((_, i) => i !== index)
        }
      }
      return d
    })
    onScheduleChange(updated)
  }

  return (
    <div className="space-y-4">
      {schedule.map((day) => (
        <Card key={day.day} className="overflow-hidden">
          <CardContent className="p-0">
            {/* Day Header */}
            <div
              className="flex items-center justify-between p-4 bg-muted/50 hover:bg-muted/70 cursor-pointer transition-colors"
              onClick={() => setExpandedDay(expandedDay === day.day ? null : day.day)}
            >
              <div className="flex items-center space-x-4 flex-1">
                <div className="w-24 font-semibold text-foreground">{day.day}</div>
                {!day.isClosed ? (
                  <div className="text-sm text-muted-foreground">
                    {day.startTime} - {day.endTime}
                    {day.breaks.length > 0 && (
                      <span className="ml-2 text-xs bg-accent/10 text-accent px-2 py-1 rounded">
                        {day.breaks.length} break{day.breaks.length !== 1 ? 's' : ''}
                      </span>
                    )}
                  </div>
                ) : (
                  <div className="text-sm text-destructive font-medium">Closed</div>
                )}
              </div>
              <SafeIcon
                name={expandedDay === day.day ? 'ChevronUp' : 'ChevronDown'}
                className="h-5 w-5 text-muted-foreground"
              />
            </div>

            {/* Day Details */}
            {expandedDay === day.day && (
              <div className="p-4 border-t border-border space-y-6">
                {/* Open/Close Toggle */}
                <div className="flex items-center justify-between">
                  <Label htmlFor={`closed-${day.day}`} className="text-base font-medium">
                    Closed on {day.day}
                  </Label>
                  <Switch
                    id={`closed-${day.day}`}
                    checked={day.isClosed}
                    onCheckedChange={(checked: boolean) => handleDayToggle(day.day, checked)}
                  />
                </div>

                {/* Time Inputs */}
                {!day.isClosed && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor={`start-${day.day}`} className="text-sm">
                          Opening Time
                        </Label>
                        <Input
                          id={`start-${day.day}`}
                          type="time"
                          value={day.startTime}
                          onChange={(e: { target: { value: string } }) =>
                            handleTimeChange(day.day, 'startTime', e.target.value)
                          }
                          className="focus-ring"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor={`end-${day.day}`} className="text-sm">
                          Closing Time
                        </Label>
                        <Input
                          id={`end-${day.day}`}
                          type="time"
                          value={day.endTime}
                          onChange={(e: { target: { value: string } }) =>
                            handleTimeChange(day.day, 'endTime', e.target.value)
                          }
                          className="focus-ring"
                        />
                      </div>
                    </div>

                    {/* Breaks Section */}
                    <div className="space-y-3 pt-4 border-t border-border">
                      <div className="flex items-center justify-between">
                        <Label className="text-sm font-medium">Breaks</Label>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleBreakAdd(day.day)}
                          className="flex items-center space-x-1"
                        >
                          <SafeIcon name="Plus" className="h-4 w-4" />
                          <span>Add Break</span>
                        </Button>
                      </div>

                      {day.breaks.length > 0 ? (
                        <div className="space-y-2">
                          {day.breaks.map((breakItem, index) => (
                            <div key={index} className="flex items-end gap-2 p-3 bg-muted/50 rounded-lg">
                              <div className="flex-1 grid grid-cols-2 gap-2">
                                <div className="space-y-1">
                                  <Label className="text-xs text-muted-foreground">
                                    Break Start
                                  </Label>
                                  <Input
                                    type="time"
                                    value={breakItem.start}
                                    onChange={(e: { target: { value: string } }) =>
                                      handleBreakChange(day.day, index, 'start', e.target.value)
                                    }
                                    className="h-8 text-sm focus-ring"
                                  />
                                </div>
                                <div className="space-y-1">
                                  <Label className="text-xs text-muted-foreground">
                                    Break End
                                  </Label>
                                  <Input
                                    type="time"
                                    value={breakItem.end}
                                    onChange={(e: { target: { value: string } }) =>
                                      handleBreakChange(day.day, index, 'end', e.target.value)
                                    }
                                    className="h-8 text-sm focus-ring"
                                  />
                                </div>
                              </div>
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => handleBreakRemove(day.day, index)}
                                className="text-destructive hover:text-destructive hover:bg-destructive/10"
                              >
                                <SafeIcon name="Trash2" className="h-4 w-4" />
                              </Button>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-sm text-muted-foreground italic">No breaks configured</p>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
