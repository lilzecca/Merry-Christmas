import { useState } from 'react'
import { motion } from 'framer-motion'
import ChristmasTree from './components/ChristmasTree'
import ChristmasGifts from './components/ChristmasGifts'
import Snowfall from './components/Snowfall'
import MusicPlayer from './components/MusicPlayer'
import Countdown from './components/Countdown'
import Letter from './components/Letter'
import './App.css'

const farPines = [
  { left: 3, width: 13, height: 34, opacity: 0.58 },
  { left: 15, width: 12, height: 27, opacity: 0.48 },
  { left: 27, width: 10, height: 22, opacity: 0.34 },
  { left: 73, width: 11, height: 26, opacity: 0.38 },
  { left: 85, width: 13, height: 34, opacity: 0.55 },
  { left: 97, width: 15, height: 42, opacity: 0.62 }
]

const nearPines = [
  { left: 0, width: 19, height: 55, opacity: 0.88 },
  { left: 10, width: 12, height: 41, opacity: 0.75 },
  { left: 23, width: 9, height: 30, opacity: 0.52 },
  { left: 78, width: 9, height: 30, opacity: 0.52 },
  { left: 90, width: 12, height: 42, opacity: 0.75 },
  { left: 100, width: 19, height: 58, opacity: 0.9 }
]

function ForestPines({ trees, layer }) {
  return (
    <div className={`forest-layer ${layer}`} aria-hidden="true">
      {trees.map((tree, index) => (
        <span
          className="forest-pine"
          key={index}
          style={{
            left: `${tree.left}%`,
            width: `${tree.width}vw`,
            height: `${tree.height}vh`,
            opacity: tree.opacity
          }}
        />
      ))}
    </div>
  )
}

function App() {
  const [lightsOn, setLightsOn] = useState(true)

  return (
    <main className="app">
      <div className="night-sky" aria-hidden="true" />
      <ForestPines trees={farPines} layer="forest-far" />
      <ForestPines trees={nearPines} layer="forest-near" />
      <div className="snow-ground" aria-hidden="true" />
      <Snowfall intensity="heavy" />

      <motion.header
        className="greeting-container"
        initial={{ opacity: 0, y: -22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.2 }}
      >
        <div className="greeting-eyebrow">❄ 只为你准备的冬日惊喜 ❄</div>
        <h1 className="main-title">祝可爱漂亮的 ccen 圣诞快乐</h1>
        <p className="subtitle">愿你被温柔环绕，愿每一个心愿都闪闪发光。</p>
        <Countdown />
      </motion.header>

      <section className="scene" aria-label="雪夜里的圣诞树">
        <div className="tree-aura" aria-hidden="true" />
        <ChristmasTree lightsOn={lightsOn} />
        <ChristmasGifts lightsOn={lightsOn} />
      </section>

      <motion.section
        className="controls"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1, duration: 0.8 }}
        aria-label="圣诞互动"
      >
        <button
          type="button"
          className={'lights-toggle ' + (lightsOn ? 'is-on' : 'is-off')}
          onClick={() => setLightsOn(value => !value)}
          aria-pressed={lightsOn}
          aria-label={lightsOn ? '关闭装饰灯' : '打开装饰灯'}
        >
          <span className="lights-toggle-indicator" aria-hidden="true" />
          <span className="lights-toggle-label">{lightsOn ? '灯光常亮' : '灯光已关闭'}</span>
          <span className="lights-toggle-state">{lightsOn ? 'ON' : 'OFF'}</span>
        </button>
        <MusicPlayer />
        <Letter />
      </motion.section>

      <div className="scene-caption">在漫天雪花里，收藏属于我们的冬日回忆 ✨</div>
    </main>
  )
}

export default App
