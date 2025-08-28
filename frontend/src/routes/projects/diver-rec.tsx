import { createFileRoute } from '@tanstack/react-router'
import DiverRecPage from '@/components/Projects/DiverRecPage'

export const Route = createFileRoute('/projects/diver-rec')({
  component: DiverRecPage,
})