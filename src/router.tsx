import { createRouter } from '@tanstack/react-router'
import { routeTree } from './routeTree.gen'

export function getRouter() {
  const router = createRouter({ routeTree })

  if (typeof window !== 'undefined') {
    // Add the filter after creation so the portal keeps native history restoration.
    router.update({
      scrollRestoration: ({ location }) => location.pathname !== '/',
    })
  }

  return router
}

declare module '@tanstack/react-router' {
  interface Register {
    router: ReturnType<typeof getRouter>
  }
}
