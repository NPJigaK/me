import { createRootRoute, HeadContent, Outlet, Scripts } from '@tanstack/react-router'
import portalStyles from '../portal/style.css?url'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      {
        name: 'description',
        content: '架空の基本プレイ無料FPS「STRIKE RELAY」のメンバーサイト。',
      },
      { title: 'STRIKE RELAY｜メンバーサイト（縦送り版）' },
    ],
    links: [
      { rel: 'icon', href: 'data:,' },
      { rel: 'stylesheet', href: portalStyles },
    ],
  }),
  component: RootDocument,
})

function RootDocument() {
  return (
    <html lang="ja">
      <head>
        <HeadContent />
      </head>
      <body id="top" className="vertical-portal">
        <Outlet />
        <Scripts />
      </body>
    </html>
  )
}
