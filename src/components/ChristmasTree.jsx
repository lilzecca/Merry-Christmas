import { motion } from 'framer-motion'
import './ChristmasTree.css'

// These small animated bulbs remain a separate layer so the existing
// light switch still controls the tree lighting independently.
const lights = [
  [490, 244], [565, 266], [648, 278], [735, 266],
  [424, 450], [510, 478], [605, 494], [700, 480], [790, 452],
  [350, 655], [450, 682], [555, 704], [660, 704], [770, 676], [850, 645],
  [280, 870], [385, 904], [510, 922], [640, 930], [770, 908], [895, 870],
  [250, 1030], [370, 1054], [500, 1060], [630, 1060], [770, 1045], [900, 1025]
]

const garlands = [
  'M418 242 C520 300 668 300 778 258',
  'M340 438 C500 510 705 500 852 420',
  'M275 640 C445 723 730 716 928 625',
  'M206 842 C440 946 755 932 1000 820',
  'M170 1034 C430 1110 772 1102 1050 1000'
]

const treeSilhouette = `M592 8
  L667 154 L700 170 L735 223 L774 273 L808 337 L848 397
  L879 463 L912 520 L940 584 L969 646 L991 710 L1023 775
  L1045 840 L1070 908 L1093 982 L1107 1045
  Q1097 1084 1057 1085 L1007 1077 L954 1094 L874 1089
  L795 1103 L714 1098 L636 1107 L560 1101 L481 1108
  L400 1098 L323 1103 L248 1088 L185 1085
  Q145 1080 136 1045 L154 982 L177 908 L203 840 L228 775
  L256 710 L278 646 L306 584 L334 520 L365 463 L396 397
  L436 337 L470 273 L507 223 L540 170 Z`

const ChristmasTree = ({ lightsOn = false }) => (
  <motion.div
    className={'christmas-tree ' + (lightsOn ? 'lights-on' : 'lights-off')}
    initial={{ opacity: 0, y: 24, scale: .94 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    transition={{ duration: 1.15, delay: .25, type: 'spring', stiffness: 75, damping: 15 }}
  >
    <svg
      className="tree-art"
      viewBox="0 0 1184 1296"
      role="img"
      aria-label="雪夜里装饰着红金挂饰与暖光灯带的圣诞树"
    >
      <defs>
        <clipPath id="christmas-tree-photo-clip">
          <path d={treeSilhouette} />
        </clipPath>
        <filter id="tree-bulb-glow" x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <image
        className="tree-photo"
        href="/月下雪夜的温馨圣诞树.jpg"
        x="0"
        y="0"
        width="1184"
        height="1296"
        preserveAspectRatio="none"
        clipPath="url(#christmas-tree-photo-clip)"
      />

      <g className="tree-light-overlay" clipPath="url(#christmas-tree-photo-clip)">
        {garlands.map((path, index) => (
          <g key={`garland-${index}`}>
            <path
              className="tree-garland-wire tree-garland-shadow"
              d={path}
              fill="none"
              stroke="#704a24"
              strokeWidth="8"
              strokeOpacity=".36"
              strokeLinecap="round"
            />
            <path
              className="tree-garland-wire"
              d={path}
              fill="none"
              stroke="#f4ce79"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
          </g>
        ))}

        {lights.map(([cx, cy], index) => (
          <circle
            key={`tree-light-${index}`}
            className="tree-light"
            cx={cx}
            cy={cy}
            r="5"
            fill="#fff0b5"
            filter="url(#tree-bulb-glow)"
            style={{ animationDelay: `${(index % 5) * .24}s` }}
          />
        ))}
      </g>
    </svg>
  </motion.div>
)

export default ChristmasTree
