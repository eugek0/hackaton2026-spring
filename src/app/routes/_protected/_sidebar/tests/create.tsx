import { CreateTestPage } from '@/pages/tests/createTest/ui/create-test/CreateTestPage'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_protected/_sidebar/tests/create')({
  component: CreateTestPage,
})
