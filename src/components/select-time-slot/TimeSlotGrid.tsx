
import SafeIcon from '@/components/common/SafeIcon'
import type { TimeSlotModel } from '@/data/appointment'

interface TimeSlotGridProps {
  timeSlots: TimeSlotModel[]
  selectedTime: string | null
  onTimeSelect: (time: string) => void
  serviceDuration: number
}

export default function TimeSlotGrid({
  timeSlots,
  selectedTime,
  onTimeSelect,
  serviceDuration,
}: TimeSlotGridProps) {
  const groupedSlots = {
    morning: timeSlots.filter(slot => {
      const hour = parseInt(slot.time.split(':')[0])
      return hour >= 6 && hour < 12
    }),
    afternoon: timeSlots.filter(slot => {
      const hour = parseInt(slot.time.split(':')[0])
      return hour >= 12 && hour < 18
    }),
    evening: timeSlots.filter(slot => {
      const hour = parseInt(slot.time.split(':')[0])
      return hour >= 18
    }),
  }

  const TimeSlotButton = ({
    slot,
    isSelected,
  }: {
    slot: TimeSlotModel
    isSelected: boolean
  }) => {
    const endTime = calculateEndTime(slot.time, slot.durationMinutes)

    return (
      <button
        onClick={() => onTimeSelect(slot.time)}
        disabled={!slot.isAvailable}
        className={`
          appointment-slot transition-all duration-200 group
          ${!slot.isAvailable ? 'appointment-slot-booked' : ''}
          ${isSelected ? 'appointment-slot-selected' : ''}
          ${slot.isAvailable && !isSelected ? 'hover:shadow-md' : ''}
        `}
      >
        <div className="flex flex-col items-center">
          <span className="font-semibold text-sm">{slot.time}</span>
          <span className="text-xs opacity-75 mt-1">
            {slot.durationMinutes}min
          </span>
          {!slot.isAvailable && (
            <span className="text-xs opacity-75 mt-1">Booked</span>
          )}
        </div>
        {isSelected && (
          <div className="absolute top-1 right-1">
            <SafeIcon name="Check" className="h-4 w-4" />
          </div>
        )}
      </button>
    )
  }

  const calculateEndTime = (startTime: string, durationMinutes: number) => {
    const [hours, minutes] = startTime.split(':').map(Number)
    const totalMinutes = hours * 60 + minutes + durationMinutes
    const endHours = Math.floor(totalMinutes / 60)
    const endMinutes = totalMinutes % 60
    return `${String(endHours).padStart(2, '0')}:${String(endMinutes).padStart(2, '0')}`
  }

  const renderTimeSlotSection = (
    title: string,
    slots: TimeSlotModel[],
    icon: string
  ) => {
    if (slots.length === 0) return null

    return (
      <div key={title} className="space-y-3">
        <div className="flex items-center space-x-2">
          <SafeIcon name={icon} className="h-5 w-5 text-primary" />
          <h4 className="font-semibold text-foreground">{title}</h4>
          <span className="text-xs text-muted-foreground ml-auto">
            {slots.filter(s => s.isAvailable).length} available
          </span>
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
          {slots.map((slot) => (
            <TimeSlotButton
              key={slot.time}
              slot={slot}
              isSelected={selectedTime === slot.time}
            />
          ))}
        </div>
      </div>
    )
  }

  const availableCount = timeSlots.filter(s => s.isAvailable).length

  return (
    <div className="medical-card">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-foreground mb-2">
          Available Time Slots
        </h3>
        <p className="text-sm text-muted-foreground">
          {availableCount} slots available • Service duration: {serviceDuration} minutes
        </p>
      </div>

      <div className="space-y-6">
        {renderTimeSlotSection('Morning', groupedSlots.morning, 'Sunrise')}
        {renderTimeSlotSection('Afternoon', groupedSlots.afternoon, 'Sun')}
        {renderTimeSlotSection('Evening', groupedSlots.evening, 'Sunset')}
      </div>

      {availableCount === 0 && (
        <div className="text-center py-8">
          <SafeIcon name="AlertCircle" className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
          <p className="text-muted-foreground font-medium">
            No available slots for this date
          </p>
          <p className="text-sm text-muted-foreground mt-1">
            Please select a different date
          </p>
        </div>
      )}

      {/* Info Box */}
      <div className="mt-6 pt-6 border-t border-border">
        <div className="bg-accent/5 border border-accent/20 rounded-lg p-4">
          <div className="flex items-start space-x-3">
            <SafeIcon name="Info" className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
            <div className="text-sm text-accent">
              <p className="font-medium mb-1">Appointment Duration</p>
              <p className="opacity-90">
                Your appointment will take approximately {serviceDuration} minutes. Please ensure you have enough time available.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
