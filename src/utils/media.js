import { unsplashUrl } from './unsplash.js'

const FALLBACK_IMAGE = '/vite.svg'

export function chooseImage({ primaryUrl, keywords = 'hygiene clean food health', width = 1200, height = 800 }) {
  if (primaryUrl) return primaryUrl
  return unsplashUrl(keywords, width, height)
}

export function onImgError(e) {
  e.currentTarget.src = FALLBACK_IMAGE
}

export function videoFallback({ primaryUrl, asset = '/assets/sample-video.mp4' }) {
  return primaryUrl || asset
}


