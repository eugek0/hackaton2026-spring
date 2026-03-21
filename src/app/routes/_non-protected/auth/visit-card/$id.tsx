import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_non-protected/auth/visit-card/$id')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/_non-protected/auth/visit-card/$id"!</div>
}
