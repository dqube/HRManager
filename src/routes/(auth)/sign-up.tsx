import { createFileRoute } from '@tanstack/react-router'
import { SignUpPage } from '@/app'

export const Route = createFileRoute('/(auth)/sign-up')({
  component: SignUpPage,
})
