import { createFileRoute } from '@tanstack/react-router'
import OMCPage from '@/components/Projects/OMCPage'

export const Route = createFileRoute('/projects/omc')({
  component: OMCPage,
})