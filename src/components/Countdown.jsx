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
  const [isExpanded, setIsExpanded] = useState(false)

  useEffect(() => {
    const timer = window.setInterval(() => setTimeLeft(getTimeLeft()), 1000)
    return () => window.clearInterval(timer)
  }, [])

  const now = new Date()
  const isNewYear = now.getMonth() === 0 && now.getDate() === 1

  return (
    <div className="countdown-widget">
      <motion.button
        className="countdown-trigger"
        type="button"
        onClick={() => setIsExpanded(value => !value)}
        aria-expanded={isExpanded}
        aria-controls="new-year-countdown"
        whileTap={{ scale: 0.96 }}
      >
        <span aria-hidden="true">✧</span>
        {isExpanded ? '收起新年倒计时' : '查看新年倒计时'}
        <span aria-hidden="true">✧</span>
      </motion.button>

      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            id="new-year-countdown"
            className="countdown-container"
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.28 }}
          >
            <AnimatePresence mode="wait">
              {isNewYear ? (
                <motion.div
                  key="new-year"
                  className="new-year-message"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                >
                  <h2>🎉 新年快乐！🎊</h2>
                  <p>愿新的一年平安喜乐，心愿皆成真。</p>
                </motion.div>
              ) : (
                <motion.div
                  key="countdown"
                  className="countdown-content"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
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
        )}
      </AnimatePresence>
    </div>
  )
}

export default Countdown
