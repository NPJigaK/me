import { createFileRoute, useHydrated, useLocation } from '@tanstack/react-router'
import { PortalView } from '../portal/portal-view'

export const Route = createFileRoute('/')({
  head: () => ({
    meta: [
      {
        name: 'description',
        content: '架空の基本プレイ無料FPS「STRIKE RELAY」のメンバーサイト。',
      },
    ],
  }),
  component: PortalPage,
})

function PortalPage() {
  const hydrated = useHydrated()
  const fragment = useLocation({
    select: ({ href }) => {
      const hashIndex = href.indexOf('#')
      return hashIndex === -1 ? '' : href.slice(hashIndex + 1)
    },
  })

  // URL fragments are only available to the browser. Keep the prerendered home
  // during hydration, then apply the fragment to the portal.
  return <PortalView fragment={hydrated ? fragment : ''} />
}
