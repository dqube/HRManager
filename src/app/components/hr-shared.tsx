// Shared HR-specific components
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

interface MetricCardProps {
  title: string
  value: string | number
  change?: string
  icon?: React.ReactNode
}

export function MetricCard({ title, value, change, icon }: MetricCardProps) {
  return (
    <Card>
      <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
        <CardTitle className='text-sm font-medium'>{title}</CardTitle>
        {icon && <div className='text-muted-foreground h-4 w-4'>{icon}</div>}
      </CardHeader>
      <CardContent>
        <div className='text-2xl font-bold'>{value}</div>
        {change && (
          <p className='text-muted-foreground text-xs'>{change}</p>
        )}
      </CardContent>
    </Card>
  )
}

interface EmployeeItemProps {
  name: string
  role: string
  department: string
  avatar?: string
  timeAgo: string
}

export function EmployeeItem({ name, role, department, avatar, timeAgo }: EmployeeItemProps) {
  return (
    <div className='flex items-center gap-4'>
      <div className='h-9 w-9 rounded-full bg-primary/10 flex items-center justify-center'>
        {avatar ? (
          <img src={avatar} alt={name} className='h-full w-full rounded-full object-cover' />
        ) : (
          <span className='text-sm font-medium'>{name.split(' ').map(n => n[0]).join('')}</span>
        )}
      </div>
      <div className='flex flex-1 flex-wrap items-center justify-between'>
        <div className='space-y-1'>
          <p className='text-sm leading-none font-medium'>{name}</p>
          <p className='text-muted-foreground text-sm'>
            {role} • {department}
          </p>
        </div>
        <div className='text-sm text-muted-foreground'>{timeAgo}</div>
      </div>
    </div>
  )
} 