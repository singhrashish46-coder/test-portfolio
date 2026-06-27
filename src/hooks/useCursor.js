import { useEffect, useRef, useState } from 'react'

const useCursor = () => {
  const cursorRef = useRef(null)
  const [isGrowing, setIsGrowing] = useState(false)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const isFinePointer = matchMedia('(pointer:fine)').matches
    const okMotion = !matchMedia('(prefers-reduced-motion:reduce)').matches
    if (!isFinePointer || !okMotion) return

    document.body.classList.add('has-cursor')
    setIsVisible(true)

    let x = window.innerWidth / 2, y = window.innerHeight / 2
    let cx = x, cy = y
    let rafId

    const onMove = e => { x = e.clientX; y = e.clientY }
    const onOver  = e => {
      setIsGrowing(Boolean(e.target.closest('a, button, [role="button"], .work-card, .filter-btn')))
    }
    const loop = () => {
      cx += (x - cx) * 0.28; cy += (y - cy) * 0.28
      if (cursorRef.current) cursorRef.current.style.transform = `translate(${cx - 3}px, ${cy - 2}px)`
      rafId = requestAnimationFrame(loop)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('mouseover', onOver, { passive: true })
    rafId = requestAnimationFrame(loop)

    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseover', onOver)
      cancelAnimationFrame(rafId)
      document.body.classList.remove('has-cursor')
    }
  }, [])

  return { cursorRef, isGrowing, isVisible }
}

export default useCursor
