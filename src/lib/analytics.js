// Does nothing until Google Analytics is configured (NEXT_PUBLIC_GA_ID)
export function track(event) {
  window.gtag?.('event', event)
}
