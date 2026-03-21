import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_protected/_sidebar/users/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/_protected/users/"!</div>
}
