/**
 * MrOopsCursor — The Mr. Oops animated cursor
 *
 * Renders a fixed SVG cursor that follows the mouse with lerp lag.
 * Auto-hides on touch/coarse-pointer devices.
 * Grows when hovering interactive elements.
 */

import useCursor from '@hooks/useCursor'

const MrOopsCursor = () => {
  const { cursorRef, isGrowing, isVisible } = useCursor()

  if (!isVisible) return null

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      style={{
        position:   'fixed',
        top:        0,
        left:       0,
        width:      30,
        height:     30,
        pointerEvents: 'none',
        zIndex:     9999,
        transform:  'translate(-3px, -2px)',
        transition: 'scale 0.15s ease',
        scale:      isGrowing ? 1.25 : 1,
        willChange: 'transform',
      }}
    >
      <svg
        width="30"
        height="30"
        viewBox="0 0 30 30"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Arrow body */}
        <path
          d="M5 3 L5 24 L10.2 18.8 L13.6 26 L17 24.4 L13.6 17.4 L21 17.4 Z"
          fill="#F5C20A"
          stroke="#0C0C0D"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        {/* Eyes */}
        <circle cx="9.2"  cy="9.3" r="1.05" fill="#0C0C0D" />
        <circle cx="13.1" cy="9.3" r="1.05" fill="#0C0C0D" />
        {/* Smile */}
        <path
          d="M9 12.4 q2 1.7 4 0"
          stroke="#0C0C0D"
          strokeWidth="1.1"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
    </div>
  )
}

export default MrOopsCursor
