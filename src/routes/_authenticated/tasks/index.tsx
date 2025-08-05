import { createFileRoute } from '@tanstack/react-router'
import { TasksPage } from '@/app'

export const Route = createFileRoute('/_authenticated/tasks/')({
  component: TasksPage,
})
