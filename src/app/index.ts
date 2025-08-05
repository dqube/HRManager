// Layout exports
export { RootLayout } from './layout/root-layout'
export { AuthenticatedLayout } from './layout/authenticated-layout'
export { AuthLayout } from './layout/auth-layout'

// Shared components
export * from './components/hr-shared'

// Dashboard pages
export { default as DashboardPage } from './(dashboard)/page'
export { default as UsersPage } from './(dashboard)/users/page'
export { default as TasksPage } from './(dashboard)/tasks/page'

// Auth pages
export { default as SignInPage } from './(auth)/sign-in/page'
export { default as SignUpPage } from './(auth)/sign-up/page' 