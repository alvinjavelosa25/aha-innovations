"use client"

import { useMemo, useEffect, useState } from "react"
import { Cloud, ICloud, renderSimpleIcon } from "react-icon-cloud"
import {
  siZapier,
  siWhatsapp,
  siFacebook,
  siStripe,
  siShopify,
  siTiktok,
  siQuickbooks,
  siGoogle,
  siInstagram,
  siWoocommerce,
  siHubspot,
  siMailchimp,
  siCalendly,
  siZoom,
  siFigma,
  siNotion,
  siTrello,
  siAsana,
  siAirtable,
  siTypeform,
  siZoho,
  siDropbox,
  siBox
} from "simple-icons"

// Brand icons from local package
const brandIcons = [
  siZapier,
  siWhatsapp,
  siFacebook,
  siStripe,
  siShopify,
  siTiktok,
  siQuickbooks,
  siGoogle,
  siInstagram,
  siWoocommerce,
  siHubspot,
  siMailchimp,
  siCalendly,
  siZoom,
  siFigma,
  siNotion,
  siTrello,
  siAsana,
  siAirtable,
  siTypeform,
  siZoho,
  siDropbox,
  siBox,
]

export const cloudProps: Omit<ICloud, "children"> = {
  containerProps: {
    style: {
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      width: "100%",
      paddingTop: 40,
    },
  },
  options: {
    reverse: true,
    depth: 1,
    wheelZoom: false,
    imageScale: 1.5,
    activeCursor: "grab",
    tooltip: "native",
    initial: [0.1, -0.1],
    clickToFront: 500,
    tooltipDelay: 0,
    outlineColour: "#0000",
    maxSpeed: 0.04,
    minSpeed: 0.02,
    radiusX: 0.9,
    radiusY: 0.9,
    radiusZ: 0.9,
  },
}

// Render local icon using react-icon-cloud's renderer
const renderLocalIcon = (icon: any) => {
  return renderSimpleIcon({
    icon,
    size: 42,
    aProps: {
      onClick: (e: any) => e.preventDefault(),
    },
  })
}

export function IconCloud() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const renderedIcons = useMemo(() => {
    if (!mounted) return []
    return brandIcons.map((icon) => renderLocalIcon(icon))
  }, [mounted])

  if (!mounted) {
    return (
      <div className="relative w-full h-full flex items-center justify-center">
        <img
          src="/logomark-red.svg"
          alt="AHA Innovations"
          className="w-16 h-16 md:w-20 md:h-20 drop-shadow-2xl"
          style={{
            filter: "drop-shadow(0 0 20px rgba(239, 68, 68, 0.5))"
          }}
        />
      </div>
    )
  }

  return (
    <div className="relative w-full h-full">
      {/* @ts-ignore */}
      <Cloud {...cloudProps}>
        <>{renderedIcons}</>
      </Cloud>

      {/* AHA Logo in the center */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none z-10">
        <img
          src="/logomark-red.svg"
          alt="AHA Innovations"
          className="w-16 h-16 md:w-20 md:h-20 drop-shadow-2xl"
          style={{
            filter: "drop-shadow(0 0 20px rgba(239, 68, 68, 0.5))"
          }}
        />
      </div>
    </div>
  )
}
