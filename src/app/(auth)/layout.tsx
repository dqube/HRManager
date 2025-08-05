import { AuthLayout } from '@/app/layout/auth-layout'

interface AuthPageLayoutProps {
  children: React.ReactNode
}

export default function AuthPageLayout({ children }: AuthPageLayoutProps) {
  return (
    <AuthLayout>
      {children}
    </AuthLayout>
  )
} 