import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import './MusicPlayer.css'

const tracks = [
  { title: 'Jingle Bells', src: '/jingle-bells.mp3' },
  { title: 'Sub Clair - Christmas', src: '/sub_clair-christmas-640379.mp3' },
]

const MusicPlayer = () => {
  const audioRefs = useRef([])
  const [activeTrack, setActiveTrack] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [missing, setMissing] = useState([false, false])

  // Prepare audio elements without starting playback or downloading tracks.
  // Music starts only after the user presses the play button.
  useEffect(() => {
    let mounted = true

    const audios = tracks.map((track, index) => {
      const audio = new Audio()
      audio.src = track.src
      audio.loop = true
      audio.volume = 0.42
      audio.preload = 'none'
      audio.addEventListener('error', () => {
        if (mounted) {
          setMissing(previous => previous.map((value, i) => i === index ? true : value))
          if (index === 0) setPlaying(false)
        }
      })
      audioRefs.current[index] = audio
      return audio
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

  const togglePlayback = async () => {
    const audio = audioRefs.current[activeTrack]
    if (!audio) return

    if (!audio.paused) {
      audio.pause()
      setPlaying(false)
      return
    }

    try {
      await audio.play()
      setPlaying(true)
      setMissing(previous => previous.map((value, i) => i === activeTrack ? false : value))
    } catch {
      setPlaying(false)
      setMissing(previous => previous.map((value, i) => i === activeTrack ? Boolean(audio.error) : value))
    }
  }

  const switchTrack = async () => {
    const nextTrack = (activeTrack + 1) % tracks.length
    const wasPlaying = audioRefs.current[activeTrack] && !audioRefs.current[activeTrack].paused

    audioRefs.current.forEach(audio => audio?.pause())
    setActiveTrack(nextTrack)
    setPlaying(false)

    // Switching while paused only changes the selected track.
    // Switching while playing continues playback of the newly selected track.
    if (!wasPlaying) return

    const nextAudio = audioRefs.current[nextTrack]
    if (!nextAudio) return
    try {
      await nextAudio.play()
      setPlaying(true)
      setMissing(previous => previous.map((value, i) => i === nextTrack ? false : value))
    } catch {
      setPlaying(false)
      setMissing(previous => previous.map((value, i) => i === nextTrack ? Boolean(nextAudio.error) : value))
    }
  }

  return (
    <motion.div
      className="music-player-list"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1, duration: .7 }}
    >
      <div className="music-player">
        <div className="music-copy">
          <span className="player-label">{playing ? '正在播放' : '点击播放背景音乐'}</span>
          <span className="player-track" aria-live="polite">{tracks[activeTrack].title}</span>
          {missing[activeTrack] && (
            <span className="music-hint" role="status">音乐文件暂时无法读取，请检查音乐文件</span>
          )}
        </div>
        <div className="music-controls">
          <button
            className={`music-control-button play-button ${playing ? 'playing' : ''}`}
            onClick={togglePlayback}
            type="button"
            aria-label={playing ? '暂停背景音乐' : '手动播放背景音乐'}
            title={playing ? '暂停背景音乐' : '点击手动播放'}
          >
            {playing ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <rect x="6" y="4" width="4" height="16" rx="1" />
                <rect x="14" y="4" width="4" height="16" rx="1" />
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M8 5v14l11-7z" />
              </svg>
            )}
          </button>
          <button
            className="music-control-button switch-track-button"
            onClick={switchTrack}
            type="button"
            aria-label="切换背景音乐"
            title="切换背景音乐"
          >
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M16 3h5v5" />
              <path d="M4 20 21 3" />
              <path d="M21 16v5h-5" />
              <path d="M15 15 21 21" />
              <path d="M4 4l5 5" />
            </svg>
          </button>
        </div>
      </div>
    </motion.div>
  )
}

export default MusicPlayer
