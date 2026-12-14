import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import './MusicPlayer.css'

const MusicPlayer = () => {
  const audioRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [audioMissing, setAudioMissing] = useState(false)
  const [autoplayBlocked, setAutoplayBlocked] = useState(false)

  useEffect(() => {
    let isMounted = true
    const audio = new Audio('/jingle-bells.mp3')
    audio.loop = true
    audio.volume = 0.42
    audio.preload = 'auto'
    audio.addEventListener('error', () => {
      if (isMounted) {
        setAudioMissing(true)
        setIsPlaying(false)
      }
    })
    audio.addEventListener('ended', () => {
      if (isMounted) setIsPlaying(false)
    })
    audioRef.current = audio

    // Attempt autoplay on entry. Some mobile browsers require a user tap first.
    audio.play().then(() => {
      if (isMounted) {
        setIsPlaying(true)
        setAudioMissing(false)
        setAutoplayBlocked(false)
      }
    }).catch(() => {
      if (isMounted) setAutoplayBlocked(true)
    })

    return () => {
      isMounted = false
      audio.pause()
      audio.removeAttribute('src')
      audio.load()
      audioRef.current = null
    }
  }, [])

  const togglePlay = async () => {
    const audio = audioRef.current
    if (!audio) return

    if (!audio.paused) {
      audio.pause()
      setIsPlaying(false)
      return
    }

    try {
      await audio.play()
      setIsPlaying(true)
      setAudioMissing(false)
      setAutoplayBlocked(false)
    } catch {
      setIsPlaying(false)
      if (audio.error) setAudioMissing(true)
      else setAutoplayBlocked(true)
    }
  }

  return (
    <motion.div
      className="music-player"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1, duration: .7 }}
    >
      <button
        className={`play-button ${isPlaying ? 'playing' : ''}`}
        onClick={togglePlay}
        type="button"
        aria-label={isPlaying ? '暂停背景音乐' : '播放背景音乐'}
      >
        {isPlaying ? (
          <svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <rect x="6" y="4" width="4" height="16" rx="1" />
            <rect x="14" y="4" width="4" height="16" rx="1" />
          </svg>
        ) : (
          <svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M8 5v14l11-7z" />
          </svg>
        )}
      </button>
      <div className="music-copy">
        <span className="player-label">
          {isPlaying ? '正在播放' : autoplayBlocked ? '点击播放背景音乐' : '圣诞背景音乐'}
        </span>
        <span className="player-track">Jingle Bells</span>
      </div>
      {(audioMissing || autoplayBlocked) && (
        <span className="music-hint" role="status">
          {audioMissing ? '音乐文件暂时无法读取' : '浏览器可能需要手动启动'}
        </span>
      )}
    </motion.div>
  )
}

export default MusicPlayer
