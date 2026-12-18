import { motion } from 'framer-motion'
import './ChristmasTree.css'

// Keep the original tree silhouette and its proportions.
// Fewer lights animate, and their animation is handled by lightweight CSS.
const lights = [
  [151, 117], [190, 139], [126, 170], [216, 190],
  [99, 218], [156, 232], [241, 251], [75, 276]
]

const ornaments = [
  [170, 126, 8, 'ruby'],
  [133, 182, 8, 'gold'],
  [204, 205, 8, 'ruby'],
  [91, 252, 8, 'gold'],
  [164, 270, 8, 'ruby'],
  [244, 278, 8, 'gold'],
  [120, 326, 8, 'ruby'],
  [211, 338, 8, 'gold'],
  [190, 154, 6.5, 'pearl'],
  [157, 211, 7, 'gold'],
  [230, 245, 7.5, 'ruby'],
  [145, 302, 6.5, 'pearl']
]

const ChristmasTree = ({ lightsOn = true }) => (
  <motion.div
    className={'christmas-tree ' + (lightsOn ? 'lights-on' : 'lights-off')}
    initial={{ opacity: 0, y: 24, scale: .94 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    transition={{ duration: 1.15, delay: .25, type: 'spring', stiffness: 75, damping: 15 }}
  >
    <svg className="tree-art" viewBox="0 0 340 470" role="img" aria-label="一棵装饰着金色灯光与红金挂饰的圣诞树">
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
        <linearGradient id="boughFace" x1="0" y1="0" x2="0.9" y2="1">
          <stop offset="0%" stopColor="#43845b" />
          <stop offset="52%" stopColor="#236744" />
          <stop offset="100%" stopColor="#104531" />
        </linearGradient>
        <linearGradient id="boughEdge" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#8ebc8d" stopOpacity=".82" />
          <stop offset="48%" stopColor="#d0e0ad" stopOpacity=".7" />
          <stop offset="100%" stopColor="#527f59" stopOpacity=".7" />
        </linearGradient>
        <linearGradient id="wood" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#4b3025" />
          <stop offset="50%" stopColor="#95623e" />
          <stop offset="100%" stopColor="#4b3025" />
        </linearGradient>
        <linearGradient id="goldWire" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff0bd" />
          <stop offset="48%" stopColor="#d4a64d" />
          <stop offset="100%" stopColor="#9f7130" />
        </linearGradient>
        <radialGradient id="treeGlow">
          <stop offset="0%" stopColor="#ffe2a0" stopOpacity=".48" />
          <stop offset="100%" stopColor="#ffe2a0" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="rubyBauble" cx="32%" cy="25%" r="72%">
          <stop offset="0%" stopColor="#ffb4a3" />
          <stop offset="35%" stopColor="#d85c5b" />
          <stop offset="100%" stopColor="#8e2639" />
        </radialGradient>
        <radialGradient id="goldBauble" cx="30%" cy="22%" r="75%">
          <stop offset="0%" stopColor="#fff8d9" />
          <stop offset="38%" stopColor="#f2d081" />
          <stop offset="100%" stopColor="#ad742c" />
        </radialGradient>
        <radialGradient id="pearlBauble" cx="30%" cy="24%" r="75%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="55%" stopColor="#f4e8c9" />
          <stop offset="100%" stopColor="#bba77f" />
        </radialGradient>
        <radialGradient id="starAura">
          <stop offset="0%" stopColor="#ffe8a8" stopOpacity=".56" />
          <stop offset="100%" stopColor="#ffe8a8" stopOpacity="0" />
        </radialGradient>
        <filter id="softGlow" x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="5" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <filter id="lightGlow" x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="2.2" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>

      <ellipse cx="170" cy="437" rx="128" ry="22" fill="url(#treeGlow)" />
      <circle className="tree-star-aura" cx="170" cy="34" r="34" fill="url(#starAura)" />
      <path d="M146 370 H194 V451 H146 Z" fill="url(#wood)" />
      <path d="M170 26 C157 55 147 77 135 101 H157 C139 126 122 151 105 177 H135 C110 209 82 246 55 283 H137 V390 H203 V283 H285 C258 246 230 209 205 177 H235 C218 151 201 126 183 101 H205 C193 77 183 55 170 26Z" fill="url(#pineGreen)" filter="url(#softGlow)" />

      <g className="tree-layered-boughs">
        <path d="M170 37 C158 60 149 78 130 98 C140 95 150 98 158 105 C145 109 132 119 119 135 C135 129 148 134 157 142 C138 151 119 165 94 190 C116 181 132 187 142 197 C119 215 98 238 65 272 C96 256 119 264 132 276 C113 291 91 307 49 327 C89 320 124 328 148 337 L192 337 C216 328 251 320 291 327 C249 307 227 291 208 276 C221 264 244 256 275 272 C242 238 221 215 198 197 C208 187 224 181 246 190 C221 165 202 151 183 142 C192 134 205 129 221 135 C208 119 195 109 182 105 C190 98 200 95 210 98 C191 78 182 60 170 37Z" fill="url(#boughFace)" stroke="#0b4933" strokeOpacity=".5" strokeWidth="2.2" />
        <path d="M130 98 C145 104 157 108 170 108 C183 108 195 104 210 98 M119 135 C139 145 154 149 170 149 C186 149 201 145 221 135 M94 190 C122 202 146 207 170 207 C194 207 218 202 246 190 M65 272 C103 286 139 292 170 292 C201 292 237 286 275 272 M49 327 C91 341 131 347 170 347 C209 347 249 341 291 327" fill="none" stroke="url(#boughEdge)" strokeWidth="3.2" strokeLinecap="round" opacity=".78" />
        <path d="M139 113 C151 124 160 127 170 127 C180 127 189 124 201 113 M121 158 C142 171 157 175 170 175 C183 175 198 171 219 158 M94 220 C124 235 150 240 170 240 C190 240 216 235 246 220 M77 292 C112 306 145 311 170 311 C195 311 228 306 263 292" fill="none" stroke="#0a392a" strokeOpacity=".42" strokeWidth="5" strokeLinecap="round" />
      </g>
      <g className="tree-pine-needles" fill="none" strokeLinecap="round">
        <path d="M145 81 l-13 7 M151 88 l-15 4 M195 81 l13 7 M189 88 l15 4
          M127 119 l-15 8 M137 126 l-16 5 M213 119 l15 8 M203 126 l16 5
          M106 171 l-18 10 M119 178 l-20 6 M234 171 l18 10 M221 178 l20 6
          M84 249 l-21 12 M99 258 l-23 8 M256 249 l21 12 M241 258 l23 8
          M76 309 l-22 10 M95 316 l-20 7 M264 309 l22 10 M245 316 l20 7"
          stroke="#a4c59a" strokeOpacity=".5" strokeWidth="2.2" />
        <path d="M157 74 l-6 8 M183 74 l6 8 M141 108 l-8 9 M199 108 l8 9
          M119 153 l-10 10 M221 153 l10 10 M94 224 l-12 11 M246 224 l12 11
          M78 286 l-12 10 M262 286 l12 10"
          stroke="#0a392a" strokeOpacity=".48" strokeWidth="2.8" />
      </g>
      <g className="tree-garland-beads" fill="#f6d98f" stroke="#fff0c5" strokeWidth=".8">
        <circle cx="167" cy="119" r="2.2" /><circle cx="205" cy="139" r="2.2" />
        <circle cx="166" cy="179" r="2.2" /><circle cx="210" cy="207" r="2.2" />
        <circle cx="181" cy="250" r="2.2" /><circle cx="143" cy="270" r="2.2" />
        <circle cx="184" cy="314" r="2.2" /><circle cx="145" cy="350" r="2.2" />
      </g>
      <g className="tree-mini-snow" fill="#f4f5e8" opacity=".78">
        <circle cx="151" cy="104" r="1.8" /><circle cx="188" cy="145" r="1.5" />
        <circle cx="119" cy="193" r="1.8" /><circle cx="222" cy="224" r="1.7" />
        <circle cx="83" cy="277" r="1.8" /><circle cx="260" cy="291" r="1.8" />
        <circle cx="139" cy="333" r="1.5" /><circle cx="204" cy="359" r="1.7" />
      </g>
      <g className="tree-bough-detail" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M170 67 C158 82 148 91 126 105 M170 67 C182 82 192 91 214 105" stroke="#75a982" strokeOpacity=".52" strokeWidth="3" />
        <path d="M145 116 C132 135 116 151 91 177 M195 116 C208 135 224 151 249 177" stroke="#6fa17b" strokeOpacity=".58" strokeWidth="4" />
        <path d="M126 190 C106 214 82 239 43 282 M214 190 C234 214 258 239 297 282" stroke="#5e946e" strokeOpacity=".55" strokeWidth="5" />
        <path d="M151 125 l-17 8 M145 139 l-20 10 M189 125 l17 8 M195 139 l20 10 M119 201 l-23 9 M111 218 l-24 12 M221 201 l23 9 M229 218 l24 12 M91 291 l-23 8 M105 307 l-24 12 M249 291 l23 8 M235 307 l24 12" stroke="#8db894" strokeOpacity=".48" strokeWidth="2.2" />
        <path d="M170 84 V368" stroke="#8db894" strokeOpacity=".13" strokeWidth="2" />
      </g>
      <g className="tree-needle-detail" fill="none" strokeLinecap="round">
        <path d="M157 93 l-10 5 M183 93 l10 5 M135 151 l-13 7 M205 151 l13 7 M111 239 l-17 8 M229 239 l17 8 M84 320 l-18 8 M256 320 l18 8" stroke="#a5c5a0" strokeOpacity=".38" strokeWidth="1.5" />
        <path d="M164 111 l-7 6 M176 111 l7 6 M145 177 l-9 7 M195 177 l9 7 M121 270 l-12 8 M219 270 l12 8 M104 345 l-13 7 M236 345 l13 7" stroke="#0b382a" strokeOpacity=".42" strokeWidth="2" />
      </g>
      <path d="M135 101 H205 M105 177 H235 M55 283 H285" stroke="#6ba77a" strokeOpacity=".6" strokeWidth="3" />
      <path d="M136 101 C151 110 188 110 204 101 M105 177 C127 188 212 188 235 177 M55 283 C90 298 250 298 285 283" stroke="#d8edf0" strokeOpacity=".84" strokeWidth="6" fill="none" strokeLinecap="round" />
      <path d="M136 101 C151 110 188 110 204 101 M105 177 C127 188 212 188 235 177 M55 283 C90 298 250 298 285 283" stroke="#fff" strokeOpacity=".55" strokeWidth="2" fill="none" strokeLinecap="round" />

      <path className="tree-garland-wire tree-garland-shadow" d="M150 112 C220 139 111 176 205 206 C278 235 102 258 183 293 C249 322 110 348 174 377" fill="none" stroke="#805b2e" strokeOpacity=".45" strokeWidth="7" strokeLinecap="round" />
      <path className="tree-garland-wire" d="M150 112 C220 139 111 176 205 206 C278 235 102 258 183 293 C249 322 110 348 174 377" fill="none" stroke="url(#goldWire)" strokeWidth="4.5" strokeLinecap="round" />
      <path className="tree-garland-wire" d="M150 112 C220 139 111 176 205 206 C278 235 102 258 183 293 C249 322 110 348 174 377" fill="none" stroke="#fff2c5" strokeOpacity=".62" strokeWidth="1.1" strokeLinecap="round" />

      {lights.map(([cx, cy], index) => (
        <circle
          key={`light-${index}`}
          className="tree-light"
          cx={cx}
          cy={cy}
          r="3.8"
          fill="#fff0b5"
          filter="url(#lightGlow)"
          style={{ animationDelay: `${(index % 4) * 0.32}s` }}
        />
      ))}

      {ornaments.map(([cx, cy, radius, tone], index) => {
        const fill = tone === 'ruby'
          ? 'url(#rubyBauble)'
          : tone === 'gold'
            ? 'url(#goldBauble)'
            : 'url(#pearlBauble)'

        return (
          <g key={`ornament-${index}`} className="tree-ornament">
            <path d={`M ${cx} ${cy - radius} v -3.5`} stroke="#e9c77d" strokeWidth="1.4" fill="none" />
            <rect x={cx - 2.5} y={cy - radius - 4.5} width="5" height="3" rx="1" fill="#d5ad61" />
            <circle cx={cx} cy={cy} r={radius} fill={fill} stroke="#fff1cf" strokeOpacity=".82" strokeWidth="1.1" />
            <ellipse cx={cx - radius * .28} cy={cy - radius * .32} rx={radius * .22} ry={radius * .3} fill="#fff" fillOpacity=".58" />
          </g>
        )
      })}

      <g className="tree-ribbon" transform="translate(122 156)">
        <path d="M0 1 C-11 -11 -22 -6 -14 4 L-2 6 Z M0 1 C11 -11 22 -6 14 4 L2 6 Z" fill="#b94349" stroke="#f1c77e" strokeWidth="1" />
        <path d="M-2 5 L-10 17 L-1 13 L1 5 M2 5 L10 17 L1 13" fill="#992d39" stroke="#d9a85d" strokeWidth=".8" />
        <circle cx="0" cy="3" r="3" fill="#f4d58d" />
      </g>
      <g className="tree-ribbon" transform="translate(222 294) scale(.82)">
        <path d="M0 1 C-11 -11 -22 -6 -14 4 L-2 6 Z M0 1 C11 -11 22 -6 14 4 L2 6 Z" fill="#b94349" stroke="#f1c77e" strokeWidth="1" />
        <path d="M-2 5 L-10 17 L-1 13 L1 5 M2 5 L10 17 L1 13" fill="#992d39" stroke="#d9a85d" strokeWidth=".8" />
        <circle cx="0" cy="3" r="3" fill="#f4d58d" />
      </g>

      <g fill="#fff0bd" opacity=".9">
        <path d="M111 221 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2Z" />
        <path d="M226 166 l1.5 4 4 1.5 -4 1.5 -1.5 4 -1.5 -4 -4 -1.5 4 -1.5Z" />
        <path d="M183 351 l1.5 4 4 1.5 -4 1.5 -1.5 4 -1.5 -4 -4 -1.5 4 -1.5Z" />
      </g>

      <circle className="tree-star-aura" cx="170" cy="34" r="14" fill="url(#starAura)" />
      <path
        className="tree-star"
        d="M170 5 L178 26 L199 28 L183 42 L188 63 L170 51 L152 63 L157 42 L141 28 L162 26 Z"
        fill="#ffe6a0"
        stroke="#fff6d4"
        strokeWidth="2"
        filter="url(#softGlow)"
      />
      <path className="tree-star-core" d="M170 15 L174 29 L188 30 L177 39 L181 52 L170 44 L159 52 L163 39 L152 30 L166 29 Z" fill="#fff4cc" fillOpacity=".42" />
    </svg>
  </motion.div>
)

export default ChristmasTree
