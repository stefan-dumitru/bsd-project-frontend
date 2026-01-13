
import { Button } from '@/components/ui/button.tsx'
import SafeIcon from '@/components/common/SafeIcon'
import { cn } from '@/lib/utils'

type ServiceCategory = 'All' | 'Dental' | 'Dermatology' | 'Beauty' | 'General'

interface ServiceCategoryFilterProps {
  selectedCategory: ServiceCategory
  onCategoryChange: (category: ServiceCategory) => void
}

const categories: { id: ServiceCategory; label: string; icon: string }[] = [
  { id: 'All', label: 'All Services', icon: 'Grid' },
  { id: 'Dental', label: 'Dental', icon: 'Tooth' },
  { id: 'Dermatology', label: 'Dermatology', icon: 'Pill' },
  { id: 'Beauty', label: 'Beauty', icon: 'Sparkles' },
  { id: 'General', label: 'General', icon: 'Stethoscope' },
]

export default function ServiceCategoryFilter({
  selectedCategory,
  onCategoryChange,
}: ServiceCategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-3">
      {categories.map((category) => (
        <Button
          key={category.id}
          variant={selectedCategory === category.id ? 'default' : 'outline'}
          size="sm"
          onClick={() => onCategoryChange(category.id)}
          className={cn(
            'transition-all duration-200',
            selectedCategory === category.id && 'shadow-soft'
          )}
        >
          <SafeIcon name={category.icon} className="mr-2 h-4 w-4" />
          {category.label}
        </Button>
      ))}
    </div>
  )
}
