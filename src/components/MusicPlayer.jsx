import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import './MusicPlayer.css'

const MusicPlayer = () => {
  const audioRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [audioMissing, setAudioMissing] = useState(false)

  useEffect(() => {
    const audio = new Audio('/jingle-bell-rock.mp3')
    audio.loop = true
    audio.volume = 0.42
    audio.preload = 'none'
    audio.addEventListener('error', () => setAudioMissing(true))
    audio.addEventListener('ended', () => setIsPlaying(false))
    audioRef.current = audio

    return () => {
      audio.pause()
      audio.removeAttribute('src')
      audio.load()
      audioRef.current = null
    }
  }, [])

  const togglePlay = async () => {
    const audio = audioRef.current
    if (!audio) return

    if (isPlaying) {
      audio.pause()
      setIsPlaying(false)
      return
    }

    try {
      await audio.play()
      setIsPlaying(true)
      setAudioMissing(false)
    } catch {
      setIsPlaying(false)
      setAudioMissing(true)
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
        <span className="player-label">{isPlaying ? '正在播放' : '圣诞背景音乐'}</span>
        <span className="player-track">Jingle Bell Rock</span>
      </div>
      {audioMissing && (
        <span className="music-hint" role="status">请先添加正版音频文件</span>
      )}
    </motion.div>
  )
}

export default MusicPlayer
