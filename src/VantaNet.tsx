'use client'

import Script from 'next/script'
import { useEffect, useState } from 'react'

type VantaEffect = {
  destroy: () => void
}

declare global {
  interface Window {
    VANTA?: {
      NET: (options: Record<string, unknown>) => VantaEffect
    }
  }
}

export default function VantaNet() {
  const [threeReady, setThreeReady] = useState(false)
  const [vantaReady, setVantaReady] = useState(false)

  useEffect(() => {
    if (!vantaReady || !window.VANTA) return

    const effect = window.VANTA.NET({
      el: '#top',
      mouseControls: true,
      touchControls: true,
      gyroControls: false,
      minHeight: 200,
      minWidth: 200,
      scale: 1,
      scaleMobile: 1,
      color: 0xc5c5c5,
      backgroundColor: 0xf1f1f5,
      showDots: false,
    })

    return () => effect.destroy()
  }, [vantaReady])

  return (
    <>
      <Script
        src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r134/three.min.js"
        strategy="afterInteractive"
        onLoad={() => setThreeReady(true)}
      />
      {threeReady && (
        <Script
          src="https://cdn.jsdelivr.net/npm/vanta@latest/dist/vanta.net.min.js"
          strategy="afterInteractive"
          onLoad={() => setVantaReady(true)}
        />
      )}
    </>
  )
}
