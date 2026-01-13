
import { useState } from 'react'
import { Button } from '@/components/ui/button.tsx'
import SafeIcon from '@/components/common/SafeIcon'
import { type DoctorAppointmentModel } from '@/data/appointment'

interface CalendarViewProps {
  selectedDate: Date
  onDateChange: (date: Date) => void
  appointments: DoctorAppointmentModel[]
}

export default function CalendarView({
  selectedDate,
  onDateChange,
  appointments,
}: CalendarViewProps) {
  const [currentMonth, setCurrentMonth] = useState(selectedDate)

  const monthStart = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1)
  const monthEnd = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0)
  
  // Create array of all days in month
  const daysInMonth = []
  for (let i = 1; i <= monthEnd.getDate(); i++) {
    daysInMonth.push(new Date(currentMonth.getFullYear(), currentMonth.getMonth(), i))
  }

  // Get days from previous month to fill the grid
  const firstDayOfWeek = monthStart.getDay()
  const previousMonthDays = Array.from({ length: firstDayOfWeek }, (_, i) => {
    const date = new Date(monthStart)
    date.setDate(date.getDate() - (firstDayOfWeek - i))
    return date
  })

  // Get days from next month to fill the grid
  const totalCells = previousMonthDays.length + daysInMonth.length
  const nextMonthDays = Array.from(
    { length: 42 - totalCells },
    (_, i) => {
      const date = new Date(monthEnd)
      date.setDate(date.getDate() + i + 1)
      return date
    }
  )

  const allDays = [...previousMonthDays, ...daysInMonth, ...nextMonthDays]

const getAppointmentsForDate = (date: Date) => {
    return appointments.filter((apt) => {
      const aptDate = new Date(apt.date)
      return aptDate.getDate() === date.getDate() &&
             aptDate.getMonth() === date.getMonth() &&
             aptDate.getFullYear() === date.getFullYear()
    })
  }

  const handlePrevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1))
  }

  const handleNextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1))
  }

  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

  return (
    <div className="space-y-6">
{/* Month Navigation */}
       <div className="flex items-center justify-between">
         <h2 className="text-xl font-semibold text-foreground">
           {currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
         </h2>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="icon"
            onClick={handlePrevMonth}
          >
            <SafeIcon name="ChevronLeft" className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={handleNextMonth}
          >
            <SafeIcon name="ChevronRight" className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="border border-border rounded-lg overflow-hidden">
        {/* Week Days Header */}
        <div className="grid grid-cols-7 bg-muted">
          {weekDays.map((day) => (
            <div
              key={day}
              className="p-3 text-center font-semibold text-sm text-muted-foreground"
            >
              {day}
            </div>
          ))}
        </div>

        {/* Calendar Days */}
        <div className="grid grid-cols-7">
{allDays.map((day, index) => {
             const isCurrentMonth = day.getMonth() === currentMonth.getMonth()
             const isSelected = day.getDate() === selectedDate.getDate() &&
                                day.getMonth() === selectedDate.getMonth() &&
                                day.getFullYear() === selectedDate.getFullYear()
             const dayAppointments = getAppointmentsForDate(day)

             return (
               <div
                 key={index}
                 className={`min-h-24 p-2 border-r border-b border-border cursor-pointer transition-colors ${
                   !isCurrentMonth ? 'bg-muted/30' : 'bg-background'
                 } ${isSelected ? 'bg-primary/10' : 'hover:bg-muted/50'}`}
                 onClick={() => onDateChange(day)}
               >
                 <div className={`text-sm font-semibold mb-1 ${
                   isCurrentMonth ? 'text-foreground' : 'text-muted-foreground'
                 }`}>
                   {day.getDate()}
                 </div>
                {dayAppointments.length > 0 && (
                  <div className="space-y-1">
                    {dayAppointments.slice(0, 2).map((apt) => (
                      <div
                        key={apt.id}
                        className="text-xs bg-primary/20 text-primary px-1 py-0.5 rounded truncate"
                      >
                        {apt.timeStart}
                      </div>
                    ))}
                    {dayAppointments.length > 2 && (
                      <div className="text-xs text-muted-foreground px-1">
                        +{dayAppointments.length - 2} more
                      </div>
                    )}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>

{/* Selected Date Info */}
       {selectedDate && (
         <div className="bg-muted/50 rounded-lg p-4">
           <p className="text-sm text-muted-foreground mb-2">
             Selected: {selectedDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
           </p>
          <p className="text-sm font-medium text-foreground">
            {getAppointmentsForDate(selectedDate).length} appointment(s) scheduled
          </p>
        </div>
      )}
    </div>
  )
}
