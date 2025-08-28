import { createFileRoute } from '@tanstack/react-router'
import ProjectsPage from '@/components/Projects/ProjectsPage'

export const Route = createFileRoute('/projects')({
  component: ProjectsPage,
})