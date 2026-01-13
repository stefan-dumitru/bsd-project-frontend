
'use client'

import { useState, type SetStateAction } from 'react'
import { Button } from '@/components/ui/button.tsx'
import { Input } from '@/components/ui/input.tsx'
import { Label } from '@/components/ui/label.tsx'
import { Card, CardContent } from '@/components/ui/card.tsx'
import { Textarea } from '@/components/ui/textarea.tsx'
import SafeIcon from '@/components/common/SafeIcon'
import { Badge } from '@/components/ui/badge.tsx'

interface Exception {
  date: string
  reason: string
  isClosed: boolean
}

interface HolidayManagerProps {
  exceptions: Exception[]
  onExceptionsChange: (exceptions: Exception[]) => void
}

export default function HolidayManager({
  exceptions,
  onExceptionsChange,
}: HolidayManagerProps) {
  const [newDate, setNewDate] = useState('')
  const [newReason, setNewReason] = useState('')
  const [isAdding, setIsAdding] = useState(false)

  const handleAddException = () => {
    if (!newDate || !newReason.trim()) {
      return
    }

    const newException: Exception = {
      date: newDate,
      reason: newReason.trim(),
      isClosed: true,
    }

    onExceptionsChange([...exceptions, newException])
    setNewDate('')
    setNewReason('')
    setIsAdding(false)
  }

  const handleRemoveException = (index: number) => {
    onExceptionsChange(exceptions.filter((_, i) => i !== index))
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString + 'T00:00:00')
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  }

  return (
    <div className="space-y-6">
      {/* Add New Holiday Form */}
      <Card className="bg-accent/5 border-accent/20">
        <CardContent className="pt-6">
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Add Holiday or Closure</h3>

            {!isAdding ? (
              <Button
                onClick={() => setIsAdding(true)}
                variant="outline"
                className="w-full flex items-center justify-center space-x-2"
              >
                <SafeIcon name="Plus" className="h-4 w-4" />
                <span>Add New Holiday</span>
              </Button>
            ) : (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="holiday-date" className="text-sm">
                    Date
                  </Label>
                  <Input
                    id="holiday-date"
                    type="date"
                    value={newDate}
                    onChange={(e: { target: { value: SetStateAction<string> } }) => setNewDate(e.target.value)}
                    className="focus-ring"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="holiday-reason" className="text-sm">
                    Reason
                  </Label>
                  <Textarea
                    id="holiday-reason"
                    placeholder="e.g., Christmas Day, New Year's Day, Staff Training"
                    value={newReason}
                    onChange={(e: { target: { value: SetStateAction<string> } }) => setNewReason(e.target.value)}
                    className="min-h-20 focus-ring"
                  />
                </div>

                <div className="flex gap-2">
                  <Button
                    onClick={handleAddException}
                    disabled={!newDate || !newReason.trim()}
                    className="flex-1 flex items-center justify-center space-x-2"
                  >
                    <SafeIcon name="Check" className="h-4 w-4" />
                    <span>Add Holiday</span>
                  </Button>
                  <Button
                    onClick={() => {
                      setIsAdding(false)
                      setNewDate('')
                      setNewReason('')
                    }}
                    variant="outline"
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Holidays List */}
      <div className="space-y-3">
        <h3 className="font-semibold text-foreground">Scheduled Closures</h3>

        {exceptions.length > 0 ? (
          <div className="space-y-2">
            {exceptions.map((exception, index) => (
              <Card key={index} className="overflow-hidden">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 space-y-2">
                      <div className="flex items-center gap-2">
                        <SafeIcon name="Calendar" className="h-4 w-4 text-primary" />
                        <span className="font-medium text-foreground">
                          {formatDate(exception.date)}
                        </span>
                        <Badge variant="outline" className="bg-destructive/10 text-destructive border-destructive/20">
                          Closed
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{exception.reason}</p>
                    </div>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => handleRemoveException(index)}
                      className="text-destructive hover:text-destructive hover:bg-destructive/10"
                    >
                      <SafeIcon name="Trash2" className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="bg-muted/50">
            <CardContent className="p-6 text-center">
              <SafeIcon name="Calendar" className="h-8 w-8 text-muted-foreground mx-auto mb-2 opacity-50" />
              <p className="text-sm text-muted-foreground">No holidays or closures scheduled</p>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Upcoming Closures Preview */}
      {exceptions.length > 0 && (
        <Card className="bg-primary/5 border-primary/20">
          <CardContent className="pt-6">
            <div className="space-y-2">
              <h4 className="font-medium text-foreground flex items-center space-x-2">
                <SafeIcon name="AlertCircle" className="h-4 w-4 text-primary" />
                <span>Upcoming Closures</span>
              </h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                {exceptions
                  .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
                  .slice(0, 3)
                  .map((exception, index) => (
                    <li key={index} className="flex items-center space-x-2">
                      <span className="text-primary">•</span>
                      <span>{formatDate(exception.date)} - {exception.reason}</span>
                    </li>
                  ))}
              </ul>
              {exceptions.length > 3 && (
                <p className="text-xs text-muted-foreground pt-2">
                  +{exceptions.length - 3} more closure{exceptions.length - 3 !== 1 ? 's' : ''}
                </p>
              )}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
