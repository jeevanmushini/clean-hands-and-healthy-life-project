import Lottie from 'lottie-react'
import { useEffect, useState } from 'react'

export default function RemoteLottie({ src, className }) {
  const [data, setData] = useState(null)
  useEffect(() => {
    let mounted = true
    fetch(src).then(r => r.json()).then(json => {
      if (mounted) setData(json)
    }).catch(() => {})
    return () => { mounted = false }
  }, [src])
  if (!data) return <div className={className} />
  return <Lottie animationData={data} loop className={className} />
}


