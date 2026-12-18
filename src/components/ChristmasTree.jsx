import { motion } from 'framer-motion'
import './ChristmasTree.css'

// The bulbs and garland overlay stay separate from the photo so the existing
// lightsOn switch can still turn the decorative lighting on and off.
const lights = [
  [565, 268], [650, 278], [735, 268],
  [430, 454], [555, 494], [700, 480], [800, 448],
  [350, 660], [510, 704], [675, 704], [850, 650],
  [285, 870], [500, 930], [760, 910], [900, 870],
  [375, 1050], [630, 1060], [850, 1040]
]

const garlands = [
  'M418 242 C520 300 668 300 778 258',
  'M340 438 C500 510 705 500 852 420',
  'M275 640 C445 723 730 716 928 625',
  'M206 842 C440 946 755 932 1000 820',
  'M170 1034 C430 1110 772 1102 1050 1000'
]

// A traced tree-only silhouette keeps the uploaded moonlit scene's tree,
// while removing the moon, cabin, sign, gift boxes and separate snowman.
const treeSilhouette = "M 549 162 L 558 166 L 563 182 L 528 171 L 507 179 L 499 192 L 506 196 L 509 208 L 515 210 L 511 215 L 524 230 L 519 240 L 487 234 L 484 248 L 494 266 L 465 260 L 453 264 L 443 278 L 458 290 L 454 295 L 474 302 L 469 311 L 473 325 L 453 320 L 437 324 L 422 345 L 449 362 L 443 369 L 413 373 L 404 384 L 413 397 L 439 407 L 431 417 L 415 416 L 394 426 L 390 437 L 401 454 L 368 450 L 354 454 L 345 466 L 356 482 L 376 487 L 387 496 L 376 515 L 382 535 L 350 531 L 343 540 L 347 555 L 324 557 L 306 574 L 308 588 L 336 598 L 309 604 L 293 619 L 310 638 L 328 644 L 323 663 L 311 668 L 305 678 L 305 689 L 315 704 L 284 703 L 259 717 L 255 727 L 277 748 L 283 746 L 290 755 L 262 753 L 231 768 L 237 784 L 263 798 L 264 806 L 244 814 L 228 849 L 205 859 L 205 867 L 225 881 L 194 891 L 189 897 L 193 909 L 185 917 L 190 920 L 187 923 L 222 939 L 223 943 L 211 947 L 209 958 L 214 964 L 229 965 L 224 972 L 185 970 L 171 982 L 160 984 L 157 998 L 186 1013 L 196 1013 L 199 1030 L 164 1030 L 148 1044 L 160 1070 L 220 1090 L 500 1120 L 600 1125 L 700 1120 L 801 1109 L 900 1108 L 1040 1090 L 1060 1020 L 1031 1011 L 1054 994 L 1030 973 L 1039 962 L 1031 943 L 1020 932 L 1002 928 L 993 920 L 1020 914 L 1027 902 L 1008 889 L 986 884 L 977 865 L 979 859 L 997 855 L 999 847 L 969 826 L 968 818 L 991 806 L 992 796 L 972 780 L 948 775 L 955 758 L 936 745 L 924 744 L 927 734 L 955 727 L 963 715 L 941 696 L 917 690 L 933 679 L 933 671 L 897 656 L 902 633 L 888 612 L 893 607 L 903 608 L 903 603 L 917 595 L 902 566 L 864 565 L 869 535 L 849 518 L 856 517 L 860 509 L 868 510 L 865 504 L 880 499 L 872 481 L 864 476 L 830 474 L 844 458 L 839 451 L 807 452 L 809 439 L 800 429 L 808 424 L 809 415 L 803 407 L 818 404 L 825 390 L 809 374 L 784 368 L 799 359 L 797 355 L 805 353 L 806 347 L 797 339 L 773 339 L 772 319 L 751 307 L 764 299 L 765 288 L 759 283 L 734 281 L 732 262 L 722 248 L 735 239 L 738 223 L 729 219 L 708 227 L 706 212 L 700 207 L 674 207 L 692 190 L 694 180 L 684 172 L 656 174 Q 603 148 549 162 Z"

const ChristmasTree = ({ lightsOn = false }) => (
  <motion.div
    className={'christmas-tree ' + (lightsOn ? 'lights-on' : 'lights-off')}
    initial={{ opacity: 0, y: 24, scale: .94 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    transition={{ duration: 1.15, delay: .25, type: 'spring', stiffness: 75, damping: 15 }}
  >
    <svg
      className="tree-art"
      viewBox="0 0 1214 1295"
      role="img"
      aria-label="雪夜里装饰着红金挂饰与暖光灯带的圣诞树"
    >
      <defs>
        <clipPath id="christmas-tree-photo-clip" clipPathUnits="userSpaceOnUse">
          <path d={treeSilhouette} />
          {/* Reveal the original snowy top boughs so the topper meets real foliage. */}
          <path d="M 606 151
            C 596 154 590 165 582 174
            C 569 173 555 159 541 164
            C 532 165 527 172 519 171
            C 508 170 500 167 494 175
            C 488 180 491 190 499 196
            C 510 204 528 203 540 211
            C 556 220 573 233 590 238
            C 596 241 602 243 606 246
            C 610 243 616 241 622 238
            C 639 233 656 220 672 211
            C 684 203 702 204 713 196
            C 721 190 724 180 718 175
            C 712 167 704 170 693 171
            C 685 172 680 165 671 164
            C 657 159 643 173 630 174
            C 622 165 616 154 606 151 Z" />
        </clipPath>
        <radialGradient id="tree-star-halo-gradient">
          <stop offset="0%" stopColor="#ffe9a9" stopOpacity=".38" />
          <stop offset="58%" stopColor="#ffd66f" stopOpacity=".12" />
          <stop offset="100%" stopColor="#ffd66f" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="tree-star-inner-gradient" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fffde9" />
          <stop offset="55%" stopColor="#ffe8a0" />
          <stop offset="100%" stopColor="#d99a31" />
        </linearGradient>
        <linearGradient id="tree-star-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff8d9" />
          <stop offset="20%" stopColor="#f3c85d" />
          <stop offset="48%" stopColor="#b97720" />
          <stop offset="72%" stopColor="#ffe08b" />
          <stop offset="100%" stopColor="#a96a18" />
        </linearGradient>
        <linearGradient id="tree-trunk-wood" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#3b241b" />
          <stop offset="24%" stopColor="#80502e" />
          <stop offset="52%" stopColor="#a96e3d" />
          <stop offset="78%" stopColor="#704329" />
          <stop offset="100%" stopColor="#352017" />
        </linearGradient>
      </defs>

      {/* The trunk sits behind the lowest branches and extends to the snowy ground. */}
      <g className="tree-trunk" aria-hidden="true">
        <path
          d="M 548 1090 Q 607 1110 666 1090 L 683 1253 Q 607 1272 531 1253 Z"
          fill="url(#tree-trunk-wood)"
          stroke="#39251b"
          strokeWidth="5"
        />
        <path d="M 566 1110 Q 555 1175 560 1254 M 593 1118 Q 588 1182 596 1261 M 630 1118 Q 638 1184 633 1261 M 655 1107 Q 668 1170 663 1254"
          fill="none"
          stroke="#3d261c"
          strokeOpacity=".52"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path d="M 578 1130 Q 574 1185 580 1245 M 646 1135 Q 650 1189 647 1245"
          fill="none"
          stroke="#d39a61"
          strokeOpacity=".38"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </g>
      <ellipse cx="607" cy="1257" rx="112" ry="15" fill="#e9f3f3" fillOpacity=".62" />

      <image
        className="tree-photo"
        href="/月下雪夜的温馨圣诞树.jpg"
        x="0"
        y="0"
        width="1214"
        height="1295"
        preserveAspectRatio="none"
        clipPath="url(#christmas-tree-photo-clip)"
      />

      {/* A short warm-white light strand runs from the star into the upper branches. */}
      <g className="tree-star-bridge" aria-hidden="true">
        <path
          className="tree-star-bridge-wire-shadow"
          d="M 606 126 C 593 138 619 149 606 162 C 593 175 618 186 606 204"
          fill="none"
          stroke="#553d24"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          className="tree-star-bridge-wire"
          d="M 606 126 C 593 138 619 149 606 162 C 593 175 618 186 606 204"
          fill="none"
          stroke="#e2b85e"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <path
          className="tree-star-bridge-wire-highlight"
          d="M 606 128 C 596 139 616 150 606 162 C 596 174 615 187 606 202"
          fill="none"
          stroke="#fff0b8"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
        {[
          [601, 133], [611, 147], [606, 162], [601, 177], [609, 191]
        ].map(([cx, cy], index) => (
          <g key={'star-bridge-bulb-' + index}>
            <circle
              className="tree-star-bridge-bulb-aura"
              cx={cx}
              cy={cy}
              r="6.5"
            />
            <circle
              className="tree-star-bridge-bulb"
              cx={cx}
              cy={cy}
              r="3.1"
            />
            <circle
              cx={cx - 1}
              cy={cy - 1}
              r="1"
              fill="#fffef0"
              opacity=".9"
            />
          </g>
        ))}
      </g>

      <g className="tree-star-finial" aria-hidden="true" transform="translate(0 4)">
        <circle className="tree-star-halo" cx="606" cy="82" r="92" fill="url(#tree-star-halo-gradient)" />
        <path
          className="tree-star-outline"
          d="M 606 8 L 628 55 L 685 75 L 638 101 L 654 158 L 606 126 L 558 158 L 574 101 L 527 75 L 584 55 Z"
          fill="url(#tree-star-gold)"
          stroke="#fff5ca"
          strokeWidth="4.5"
          strokeLinejoin="round"
        />
        <path
          className="tree-star-inner"
          d="M 606 24 L 622 63 L 668 77 L 631 99 L 642 143 L 606 119 L 570 143 L 581 99 L 544 77 L 590 63 Z"
          fill="none"
          stroke="#fff8dd"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        <g className="tree-star-rays" fill="none" stroke="#fffbe9" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M 606 12 L 606 84 L 685 75" />
          <path d="M 606 84 L 654 158" />
          <path d="M 606 84 L 527 75" />
          <path d="M 606 84 L 558 158" />
          <path d="M 606 84 L 606 126" />
          <path d="M 584 55 L 606 84 L 628 55" />
          <path d="M 574 101 L 606 84 L 638 101" />
        </g>
        <path
          className="tree-star-center"
          d="M 606 62 L 620 84 L 606 108 L 592 84 Z"
          fill="url(#tree-star-inner-gradient)"
          stroke="#fffef0"
          strokeWidth="1.8"
        />
        <circle cx="606" cy="84" r="3.8" fill="#fffef4" />
        <g className="tree-star-sparkles" fill="#fff7d4">
          <path d="M 554 44 L 557 52 L 565 55 L 557 58 L 554 66 L 551 58 L 543 55 L 551 52 Z" />
          <path d="M 657 43 L 660 50 L 667 53 L 660 56 L 657 63 L 654 56 L 647 53 L 654 50 Z" />
          <circle cx="606" cy="37" r="2.8" />
          <circle cx="646" cy="119" r="2.2" />
        </g>
      </g>

      <g className="tree-light-overlay" clipPath="url(#christmas-tree-photo-clip)">
        {garlands.map((path, index) => (
          <g key={'garland-' + index}>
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
            key={'tree-light-' + index}
            className="tree-light"
            cx={cx}
            cy={cy}
            r="5"
            fill="#fff0b5"
            style={{ animationDelay: (index % 5) * .24 + 's' }}
          />
        ))}
      </g>
    </svg>
  </motion.div>
)

export default ChristmasTree
