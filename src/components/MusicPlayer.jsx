import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import './MusicPlayer.css'

const tracks = [
  { title: 'Jingle Bells', src: '/jingle-bells.mp3' },
  { title: 'Sub Clair - Christmas', src: '/sub_clair-christmas-640379.mp3' },
]

const MusicPlayer = () => {
  const audioRefs = useRef([])
  const [playing, setPlaying] = useState([false, false])
  const [autoplayBlocked, setAutoplayBlocked] = useState(false)
  const [missing, setMissing] = useState([false, false])

  useEffect(() => {
    let mounted = true
    const audios = tracks.map((track, index) => {
      const audio = new Audio(track.src)
      audio.loop = true
      audio.volume = 0.42
      audio.preload = 'auto'
      audio.addEventListener('error', () => {
        if (mounted) {
          setMissing(previous => previous.map((value, i) => i === index ? true : value))
          setPlaying(previous => previous.map((value, i) => i === index ? false : value))
        }
      })
      audioRefs.current[index] = audio
      return audio
    })

    // Start with the first track; mobile browsers may require a user gesture.
    audios[0].play().then(() => {
      if (mounted) {
        setPlaying([true, false])
        setAutoplayBlocked(false)
      }
    }).catch(() => {
      if (mounted) setAutoplayBlocked(true)
    })

    return () => {
      mounted = false
      audios.forEach(audio => {
        audio.pause()
        audio.removeAttribute('src')
        audio.load()
      })
      audioRefs.current = []
    }
  }, [])

  const toggleTrack = async index => {
    const audio = audioRefs.current[index]
    if (!audio) return

    if (!audio.paused) {
      audio.pause()
      setPlaying(previous => previous.map((value, i) => i === index ? false : value))
      return
    }

    try {
      await audio.play()
      setPlaying(previous => previous.map((value, i) => i === index ? true : value))
      setMissing(previous => previous.map((value, i) => i === index ? false : value))
      if (index === 0) setAutoplayBlocked(false)
    } catch {
      setPlaying(previous => previous.map((value, i) => i === index ? false : value))
      setMissing(previous => previous.map((value, i) => i === index ? Boolean(audio.error) : value))
      if (index === 0) setAutoplayBlocked(true)
    }
  }

  return (
    <motion.div
      className="music-player-list"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1, duration: .7 }}
    >
      {tracks.map((track, index) => (
        <div className="music-player" key={track.src}>
          <button
            className={`play-button ${playing[index] ? 'playing' : ''}`}
            onClick={() => toggleTrack(index)}
            type="button"
            aria-label={playing[index] ? `暂停 ${track.title}` : `播放 ${track.title}`}
          >
            {playing[index] ? (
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
              {playing[index] ? '正在播放' : index === 0 && autoplayBlocked ? '点击播放背景音乐' : '圣诞背景音乐'}
            </span>
            <span className="player-track">{track.title}</span>
          </div>
          {missing[index] && <span className="music-hint" role="status">音乐文件暂时无法读取</span>}
          {index === 0 && autoplayBlocked && !missing[index] && (
            <span className="music-hint" role="status">浏览器可能需要手动启动</span>
          )}
        </div>
      ))}
    </motion.div>
  )
}

export default MusicPlayer
