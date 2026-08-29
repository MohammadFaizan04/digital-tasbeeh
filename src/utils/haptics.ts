/**
 * Safe haptic vibration utility for mobile browsers
 */
export function triggerHaptic(duration = 12): void {
  if (typeof window !== 'undefined' && 'navigator' in window && typeof window.navigator.vibrate === 'function') {
    try {
      window.navigator.vibrate(duration);
    } catch {
      // Haptics not allowed or unsupported
    }
  }
}

export function triggerCompletionHaptic(): void {
  if (typeof window !== 'undefined' && 'navigator' in window && typeof window.navigator.vibrate === 'function') {
    try {
      window.navigator.vibrate([30, 40, 50, 40, 60]);
    } catch {
      // Ignore
    }
  }
}
