'use client'

import Script from 'next/script'

// Google Analytics
export function GoogleAnalytics() {
  const gaId = process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS

  if (!gaId) return null

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${gaId}');
        `}
      </Script>
    </>
  )
}

// Plausible Analytics
export function PlausibleAnalytics() {
  const domain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN

  if (!domain) return null

  return (
    <Script
      defer
      data-domain={domain}
      src="https://plausible.io/js/script.js"
      strategy="afterInteractive"
    />
  )
}

// Umami Analytics
export function UmamiAnalytics() {
  const websiteId = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID

  if (!websiteId) return null

  return (
    <Script
      async
      src="https://analytics.umami.is/script.js"
      data-website-id={websiteId}
      strategy="afterInteractive"
    />
  )
}

// Analytics wrapper component
export function Analytics() {
  return (
    <>
      <GoogleAnalytics />
      <PlausibleAnalytics />
      <UmamiAnalytics />
    </>
  )
}

// Track custom events
export function trackEvent(eventName: string, properties?: Record<string, any>) {
  // Google Analytics
  if (typeof window !== 'undefined' && 'gtag' in window) {
    // @ts-ignore
    window.gtag('event', eventName, properties)
  }

  // Plausible
  if (typeof window !== 'undefined' && 'plausible' in window) {
    // @ts-ignore
    window.plausible(eventName, { props: properties })
  }

  // Umami
  if (typeof window !== 'undefined' && 'umami' in window) {
    // @ts-ignore
    window.umami.track(eventName, properties)
  }
}