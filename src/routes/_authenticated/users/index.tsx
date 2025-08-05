import { createFileRoute } from '@tanstack/react-router'
import { UsersPage } from '@/app'

export const Route = createFileRoute('/_authenticated/users/')({
  component: UsersPage,
})
