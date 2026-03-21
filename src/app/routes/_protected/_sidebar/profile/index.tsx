import { createFileRoute } from '@tanstack/react-router'
import { ProfilePage } from '@/pages/profile'

export const Route = createFileRoute('/_protected/_sidebar/profile/')({
  component: ProfilePage,
})
