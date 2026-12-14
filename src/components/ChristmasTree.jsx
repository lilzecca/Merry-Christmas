import { motion } from 'framer-motion'
import './ChristmasTree.css'

const lights = [
  [151, 117], [190, 139], [126, 170], [216, 190],
  [99, 218], [156, 232], [241, 251], [75, 276],
  [124, 292], [190, 308], [265, 319], [95, 345],
  [151, 358], [222, 365]
]

const ornaments = [
  [170, 126, '#c94b50'], [133, 182, '#f2d081'], [204, 205, '#c94b50'],
  [91, 252, '#f2d081'], [164, 270, '#c94b50'], [244, 278, '#f2d081'],
  [120, 326, '#c94b50'], [211, 338, '#f2d081']
]

const ChristmasTree = () => (
  <motion.div
    className="christmas-tree"
    initial={{ opacity: 0, y: 24, scale: .94 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    transition={{ duration: 1.15, delay: .25, type: 'spring', stiffness: 75, damping: 15 }}
  >
    <svg className="tree-art" viewBox="0 0 340 470" role="img" aria-label="一棵挂满金色灯光的圣诞树">
      <defs>
        <linearGradient id="pineGreen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#347e58" />
          <stop offset="48%" stopColor="#1d6544" />
          <stop offset="100%" stopColor="#0d3f31" />
        </linearGradient>
        <linearGradient id="branchShade" x1="0" y1="0" x2="0.9" y2="1">
          <stop offset="0%" stopColor="#4c9468" stopOpacity=".72" />
          <stop offset="100%" stopColor="#0a3a2b" stopOpacity=".12" />
        </linearGradient>
        <linearGradient id="wood" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#4b3025" />
          <stop offset="50%" stopColor="#95623e" />
          <stop offset="100%" stopColor="#4b3025" />
        </linearGradient>
        <radialGradient id="treeGlow">
          <stop offset="0%" stopColor="#ffe2a0" stopOpacity=".48" />
          <stop offset="100%" stopColor="#ffe2a0" stopOpacity="0" />
        </radialGradient>
        <filter id="softGlow" x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="5" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>

      <ellipse cx="170" cy="437" rx="128" ry="22" fill="url(#treeGlow)" />
      <path d="M146 370 H194 V451 H146 Z" fill="url(#wood)" />
      <path d="M170 26 C157 55 147 77 135 101 H157 C139 126 122 151 105 177 H135 C110 209 82 246 55 283 H137 V390 H203 V283 H285 C258 246 230 209 205 177 H235 C218 151 201 126 183 101 H205 C193 77 183 55 170 26Z" fill="url(#pineGreen)" filter="url(#softGlow)" />

      <path d="M135 101 H205 M105 177 H235 M55 283 H285" stroke="#6ba77a" strokeOpacity=".6" strokeWidth="3" />
      <path d="M136 101 C151 110 188 110 204 101 M105 177 C127 188 212 188 235 177 M55 283 C90 298 250 298 285 283" stroke="#d8edf0" strokeOpacity=".84" strokeWidth="6" fill="none" strokeLinecap="round" />
      <path d="M136 101 C151 110 188 110 204 101 M105 177 C127 188 212 188 235 177 M55 283 C90 298 250 298 285 283" stroke="#fff" strokeOpacity=".55" strokeWidth="2" fill="none" strokeLinecap="round" />

      <path d="M150 112 C220 139 111 176 205 206 C278 235 102 258 183 293 C249 322 110 348 174 377" fill="none" stroke="#d2a64d" strokeWidth="5" strokeLinecap="round" />
      <path d="M150 112 C220 139 111 176 205 206 C278 235 102 258 183 293 C249 322 110 348 174 377" fill="none" stroke="#ffe6a0" strokeOpacity=".65" strokeWidth="1.5" strokeLinecap="round" />

      {lights.map(([cx, cy], index) => (
        <motion.circle
          key={`light-${index}`}
          cx={cx}
          cy={cy}
          r="4"
          fill="#ffe6a0"
          filter="url(#softGlow)"
          animate={{ opacity: [.45, 1, .6], r: [3.2, 4.6, 3.2] }}
          transition={{ duration: 1.8 + (index % 4) * .35, delay: (index % 5) * .2, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}

      {ornaments.map(([cx, cy, fill], index) => (
        <g key={`ornament-${index}`}>
          <circle cx={cx} cy={cy} r="7" fill={fill} stroke="#fff4d4" strokeOpacity=".65" strokeWidth="1.3" />
          <circle cx={cx - 2} cy={cy - 2} r="2" fill="#fff" fillOpacity=".68" />
        </g>
      ))}

      <motion.path
        d="M170 5 L178 26 L199 28 L183 42 L188 63 L170 51 L152 63 L157 42 L141 28 L162 26 Z"
        fill="#ffe6a0"
        stroke="#fff6d4"
        strokeWidth="2"
        filter="url(#softGlow)"
        animate={{ scale: [1, 1.07, 1], opacity: [.9, 1, .92] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '170px 34px' }}
      />
    </svg>
  </motion.div>
)

export default ChristmasTree
