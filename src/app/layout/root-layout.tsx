import { Outlet } from '@tanstack/react-router'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools'
import { Toaster } from '@/components/ui/sonner'
import { NavigationProgress } from '@/components/navigation-progress'

interface RootLayoutProps {
  children?: React.ReactNode
}

export function RootLayout({ children }: RootLayoutProps) {
  return (
    <>
      <NavigationProgress />
      {children ? children : <Outlet />}
      <Toaster duration={50000} />
      {import.meta.env.MODE === 'development' && (
        <>
          <ReactQueryDevtools buttonPosition='bottom-left' />
          <TanStackRouterDevtools position='bottom-right' />
        </>
      )}
    </>
  )
} 