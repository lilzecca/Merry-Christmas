import { useMemo, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import './Snowfall.css'

const Snowfall = ({ intensity = 'heavy' }) => {
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(max-width: 600px)').matches
  )

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 600px)')
    const handleChange = event => setIsMobile(event.matches)

    setIsMobile(mediaQuery.matches)
    mediaQuery.addEventListener?.('change', handleChange)

    return () => mediaQuery.removeEventListener?.('change', handleChange)
  }, [])

  const snowflakes = useMemo(() => {
    // Keep the same snowflake design and animation, but render fewer flakes on phones.
    const count = intensity === 'heavy'
      ? (isMobile ? 28 : 68)
      : (isMobile ? 14 : 30)

    return Array.from({ length: count }, (_, i) => {
      const depth = Math.random()
      const size = depth < 0.38 ? 2 + Math.random() * 3 :
                   depth < 0.72 ? 4 + Math.random() * 4 :
                   7 + Math.random() * 5

      const fallDuration = 8 + (12 - size) * 1.5 + Math.random() * 5
      const windStrength = 50 + Math.random() * 80
      const swayDuration = 3 + Math.random() * 4

      return {
        id: i,
        left: `${-10 + Math.random() * 120}%`,
        size,
        duration: fallDuration,
        delay: Math.random() * -20,
        opacity: intensity === 'heavy'
          ? 0.5 + (depth * 0.5)
          : 0.4 + (depth * 0.4),
        windDrift: (Math.random() - 0.3) * windStrength,
        swayDuration,
        blur: depth < 0.25 ? 1.5 : depth < 0.5 ? 0.8 : 0,
        zIndex: Math.floor(depth * 5),
        rotation: Math.random() * 360,
        rotationSpeed: 2 + Math.random() * 6
      }
    })
  }, [intensity, isMobile])

  return (
    <div className="snowfall-container">
      {snowflakes.map(flake => (
        <motion.div
          key={`snow-${flake.id}`}
          className="snowflake"
          style={{
            left: flake.left,
            width: flake.size,
            height: flake.size,
            opacity: flake.opacity,
            filter: flake.blur > 0 ? `blur(${flake.blur}px)` : 'none',
            zIndex: flake.zIndex
          }}
          initial={{
            y: '-10vh',
            x: 0,
            rotate: flake.rotation
          }}
          animate={{
            y: '110vh',
            x: [0, flake.windDrift * 0.3, flake.windDrift * 0.7, flake.windDrift, flake.windDrift * 0.8],
            rotate: [flake.rotation, flake.rotation + (flake.rotationSpeed * 360)]
          }}
          transition={{
            y: {
              duration: flake.duration,
              repeat: Infinity,
              ease: 'linear',
              delay: flake.delay
            },
            x: {
              duration: flake.swayDuration,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: flake.delay
            },
            rotate: {
              duration: flake.rotationSpeed,
              repeat: Infinity,
              ease: 'linear',
              delay: flake.delay
            }
          }}
        />
      ))}
    </div>
  )
}

export default Snowfall
