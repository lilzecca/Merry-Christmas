import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './Countdown.css'

const getTimeLeft = () => {
  const now = new Date()
  const nextNewYear = new Date(now.getFullYear() + 1, 0, 1, 0, 0, 0)
  const difference = nextNewYear - now

  return {
    difference,
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / (1000 * 60)) % 60),
    seconds: Math.floor((difference / 1000) % 60)
  }
}

const Countdown = () => {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft)

  useEffect(() => {
    const timer = window.setInterval(() => setTimeLeft(getTimeLeft()), 1000)
    return () => window.clearInterval(timer)
  }, [])

  const now = new Date()\n  const isNewYear = now.getMonth() === 0 && now.getDate() === 1

  return (
    <motion.div
      className="countdown-container"
      initial={{ opacity: 0, scale: .94 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: .55 }}
    >
      <AnimatePresence mode="wait">
        {isNewYear ? (
          <motion.div key="new-year" className="new-year-message" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            <h2>🎉 新年快乐！🎊</h2>
            <p>愿新的一年平安喜乐，心愿皆成真。</p>
          </motion.div>
        ) : (
          <motion.div key="countdown" className="countdown-content" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <h3 className="countdown-title">距离新年还有</h3>
            <div className="countdown-grid">
              <div className="countdown-unit">
                <motion.div className="countdown-value" key={timeLeft.days} initial={{ y: -8, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>{String(timeLeft.days).padStart(2, '0')}</motion.div>
                <div className="countdown-label">天</div>
              </div>
              <div className="countdown-separator">:</div>
              <div className="countdown-unit">
                <motion.div className="countdown-value" key={timeLeft.hours} initial={{ y: -8, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>{String(timeLeft.hours).padStart(2, '0')}</motion.div>
                <div className="countdown-label">时</div>
              </div>
              <div className="countdown-separator">:</div>
              <div className="countdown-unit">
                <motion.div className="countdown-value" key={timeLeft.minutes} initial={{ y: -8, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>{String(timeLeft.minutes).padStart(2, '0')}</motion.div>
                <div className="countdown-label">分</div>
              </div>
              <div className="countdown-separator">:</div>
              <div className="countdown-unit">
                <motion.div className="countdown-value" key={timeLeft.seconds} initial={{ y: -8, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>{String(timeLeft.seconds).padStart(2, '0')}</motion.div>
                <div className="countdown-label">秒</div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default Countdown
