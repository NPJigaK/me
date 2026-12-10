import { createFileRoute } from '@tanstack/react-router'
import { PortalView } from '../portal/portal-view'

export const Route = createFileRoute('/')({
  component: PortalView,
})
