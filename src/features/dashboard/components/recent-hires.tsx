import { EmployeeItem } from '@/app/components/hr-shared'
import { RECENT_HIRES_DATA } from '@/app/data/hr-constants'

export function RecentHires() {
  return (
    <div className='space-y-8'>
      {RECENT_HIRES_DATA.map((hire) => (
        <EmployeeItem
          key={hire.name}
          name={hire.name}
          role={hire.role}
          department={hire.department}
          timeAgo={hire.timeAgo}
        />
      ))}
    </div>
  )
} 