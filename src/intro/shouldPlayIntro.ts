/** Plays when the app is opened on the sign-in page, unless the visitor prefers less motion. */
export function shouldPlayIntro(): boolean {
  const opensOnLogin = ['/', '/login'].includes(window.location.pathname)
  return opensOnLogin && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
}
