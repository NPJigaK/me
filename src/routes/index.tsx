import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import { getNewsRows, getRankingRows, mountPortal } from '../portal/portal'
import { PortalView } from '../portal/portal-view'

export const Route = createFileRoute('/')({
  component: PortalPage,
})

function PortalPage() {
  // Render the rows in the initial HTML so native hash navigation has the full page height.
  const [newsRows, setNewsRows] = useState(getNewsRows)
  const [rankingRows, setRankingRows] = useState(getRankingRows)

  useEffect(() => mountPortal({ setNewsRows, setRankingRows }), [])
  return <PortalView newsRows={newsRows} rankingRows={rankingRows} />
}
