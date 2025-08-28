import { createFileRoute } from '@tanstack/react-router'
import XAuctionPage from '@/components/Projects/XAuctionPage'

export const Route = createFileRoute('/projects/x-auction')({
  component: XAuctionPage,
})