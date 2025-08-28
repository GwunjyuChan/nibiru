import { createFileRoute } from '@tanstack/react-router'
import PegasusPage from '@/components/Projects/PegasusPage'

export const Route = createFileRoute('/projects/pegasus')({
  component: PegasusPage,
})