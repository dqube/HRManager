import { Outlet } from '@tanstack/react-router'

interface AuthLayoutProps {
  children?: React.ReactNode
}

export function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className='bg-primary-foreground container grid h-svh max-w-none items-center justify-center'>
      <div className='mx-auto flex w-full flex-col justify-center space-y-2 py-8 sm:w-[480px] sm:p-8'>
        <div className='mb-4 flex items-center justify-center'>
          <svg
            xmlns='http://www.w3.org/2000/svg'
            viewBox='0 0 24 24'
            fill='none'
            stroke='currentColor'
            strokeWidth='2'
            strokeLinecap='round'
            strokeLinejoin='round'
            className='mr-2 h-6 w-6'
          >
            <path d='M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2'/>
            <circle cx='9' cy='7' r='4'/>
            <path d='M22 21v-2a4 4 0 0 0-3-3.87'/>
            <path d='M16 3.13a4 4 0 0 1 0 7.75'/>
          </svg>
          <h1 className='text-xl font-medium'>HR Manager</h1>
        </div>
        {children ? children : <Outlet />}
      </div>
    </div>
  )
} 