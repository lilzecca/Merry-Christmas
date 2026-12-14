import { motion } from 'framer-motion'
import './ChristmasTree.css'

// Deliberately fixed positions: every decoration stays within the silhouette.
const lights = [
  { id: 1, left: 47, top: 12, color: '#ffe7a3' },
  { id: 2, left: 56, top: 17, color: '#fff1c2' },
  { id: 3, left: 41, top: 23, color: '#ffe7a3' },
  { id: 4, left: 61, top: 29, color: '#fff1c2' },
  { id: 5, left: 34, top: 34, color: '#ffe7a3' },
  { id: 6, left: 49, top: 38, color: '#fff1c2' },
  { id: 7, left: 66, top: 42, color: '#ffe7a3' },
  { id: 8, left: 28, top: 49, color: '#fff1c2' },
  { id: 9, left: 42, top: 54, color: '#ffe7a3' },
  { id: 10, left: 58, top: 57, color: '#fff1c2' },
  { id: 11, left: 73, top: 62, color: '#ffe7a3' },
  { id: 12, left: 34, top: 69, color: '#fff1c2' },
  { id: 13, left: 49, top: 73, color: '#ffe7a3' },
  { id: 14, left: 65, top: 78, color: '#fff1c2' }
]

const ornaments = [
  { id: 1, left: 50, top: 24, color: '#c94f54' },
  { id: 2, left: 37, top: 39, color: '#e7bd62' },
  { id: 3, left: 63, top: 43, color: '#c94f54' },
  { id: 4, left: 29, top: 58, color: '#e7bd62' },
  { id: 5, left: 49, top: 61, color: '#c94f54' },
  { id: 6, left: 70, top: 64, color: '#e7bd62' },
  { id: 7, left: 39, top: 78, color: '#c94f54' },
  { id: 8, left: 59, top: 81, color: '#e7bd62' }
]

export default function ChristmasTree() {
  return (
    <motion.div
      className="christmas-tree"
      initial={{ scale: 0.92, opacity: 0, y: 28 }}
      animate={{ scale: 1, opacity: 1, y: 0 }}
      transition={{ duration: 1.1, delay: 0.25, type: 'spring', stiffness: 85, damping: 14 }}
    >
      <motion.div
        className="tree-star"
        animate={{ scale: [1, 1.08, 1], filter: ['brightness(1)', 'brightness(1.25)', 'brightness(1)'] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        ⭐
      </motion.div>

      <div className="tree-layer tree-layer-1" />
      <div className="tree-layer tree-layer-2" />
      <div className="tree-layer tree-layer-3" />
      <div className="tree-layer tree-layer-4" />
      <div className="tree-trunk" />

      <div className="tree-decorations">
        {lights.map((light) => (
          <motion.span
            key={`light-${light.id}`}
            className="tree-light"
            style={{ left: `${light.left}%`, top: `${light.top}%`, backgroundColor: light.color }}
            animate={{ opacity: [0.55, 1, 0.7], scale: [0.85, 1.15, 0.9] }}
            transition={{ duration: 1.8 + (light.id % 4) * 0.35, delay: (light.id % 5) * 0.22, repeat: Infinity, ease: 'easeInOut' }}
          />
        ))}
        {ornaments.map((ornament) => (
          <motion.span
            key={`ornament-${ornament.id}`}
            className="ornament"
            style={{ left: `${ornament.left}%`, top: `${ornament.top}%`, backgroundColor: ornament.color }}
            animate={{ y: [0, -2, 0] }}
            transition={{ duration: 2.8 + (ornament.id % 3) * 0.4, delay: ornament.id * 0.12, repeat: Infinity, ease: 'easeInOut' }}
          />
        ))}
      </div>
    </motion.div>
  )
}
