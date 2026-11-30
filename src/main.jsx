import React, { lazy, Suspense, useEffect, useState } from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

const Analytics = lazy(() =>
  import('@vercel/analytics/react').then(({ Analytics: Component }) => ({
    default: Component,
  })),
)
const SpeedInsights = lazy(() =>
  import('@vercel/speed-insights/react').then(({ SpeedInsights: Component }) => ({
    default: Component,
  })),
)

function DeferredTelemetry() {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const loadTelemetry = () => setReady(true)
    const idleId = window.requestIdleCallback?.(loadTelemetry, { timeout: 2500 })
    const timeoutId = idleId === undefined ? window.setTimeout(loadTelemetry, 1500) : undefined

    return () => {
      if (idleId !== undefined) window.cancelIdleCallback(idleId)
      if (timeoutId !== undefined) window.clearTimeout(timeoutId)
    }
  }, [])

  if (!ready) return null

  return (
    <Suspense fallback={null}>
      <Analytics />
      <SpeedInsights />
    </Suspense>
  )
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
    <DeferredTelemetry />
  </React.StrictMode>,
)
