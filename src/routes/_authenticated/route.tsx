import { createFileRoute } from '@tanstack/react-router'
import { AuthenticatedLayout } from '@/app'

export const Route = createFileRoute('/_authenticated')({
  component: AuthenticatedLayout,
})
