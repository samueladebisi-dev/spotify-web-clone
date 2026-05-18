import React, { createContext, useContext, useState, useRef, useEffect, useCallback } from 'react'
import { songs } from '../assets/mockData.js'

const PlayerContext = createContext(null)

export function PlayerProvider({ children }) {
  const [currentSong, setCurrentSong] = useState(null)
  const [queue, setQueue] = useState([])
  const [queueIndex, setQueueIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  const [volume, setVolume] = useState(0.7)
  const [isMuted, setIsMuted] = useState(false)
  const [isShuffled, setIsShuffled] = useState(false)
  const [repeatMode, setRepeatMode] = useState('none') // none | one | all
  const [likedSongs, setLikedSongs] = useState(new Set(['s1', 's5', 's18']))
  const intervalRef = useRef(null)
  const durationRef = useRef(0)

  const startProgress = useCallback((duration) => {
    clearInterval(intervalRef.current)
    durationRef.current = duration
    intervalRef.current = setInterval(() => {
      setProgress(prev => {
        if (prev >= duration) {
          clearInterval(intervalRef.current)
          return duration
        }
        return prev + 1
      })
    }, 1000)
  }, [])

  useEffect(() => {
    if (isPlaying && currentSong) {
      startProgress(currentSong.duration)
    } else {
      clearInterval(intervalRef.current)
    }
    return () => clearInterval(intervalRef.current)
  }, [isPlaying, currentSong, startProgress])

  useEffect(() => {
    if (progress >= durationRef.current && durationRef.current > 0) {
      handleNext()
    }
  }, [progress])

  const playSong = useCallback((song, songList = null) => {
    setCurrentSong(song)
    setProgress(0)
    setIsPlaying(true)
    if (songList) {
      setQueue(songList)
      setQueueIndex(songList.findIndex(s => s.id === song.id))
    }
  }, [])

  const togglePlay = useCallback(() => {
    if (!currentSong) {
      const first = songs[0]
      playSong(first, songs)
      return
    }
    setIsPlaying(prev => !prev)
  }, [currentSong, playSong])

  const handleNext = useCallback(() => {
    if (queue.length === 0) return
    let nextIdx
    if (isShuffled) {
      nextIdx = Math.floor(Math.random() * queue.length)
    } else {
      nextIdx = (queueIndex + 1) % queue.length
    }
    setQueueIndex(nextIdx)
    setCurrentSong(queue[nextIdx])
    setProgress(0)
    setIsPlaying(true)
  }, [queue, queueIndex, isShuffled])

  const handlePrev = useCallback(() => {
    if (progress > 3) {
      setProgress(0)
      startProgress(currentSong?.duration || 0)
      return
    }
    if (queue.length === 0) return
    const prevIdx = (queueIndex - 1 + queue.length) % queue.length
    setQueueIndex(prevIdx)
    setCurrentSong(queue[prevIdx])
    setProgress(0)
    setIsPlaying(true)
  }, [progress, queue, queueIndex, currentSong, startProgress])

  const seek = useCallback((val) => {
    setProgress(val)
    if (isPlaying) startProgress(currentSong?.duration || 0)
  }, [isPlaying, currentSong, startProgress])

  const toggleMute = useCallback(() => setIsMuted(prev => !prev), [])
  const toggleShuffle = useCallback(() => setIsShuffled(prev => !prev), [])
  const cycleRepeat = useCallback(() => {
    setRepeatMode(prev => prev === 'none' ? 'all' : prev === 'all' ? 'one' : 'none')
  }, [])

  const toggleLike = useCallback((songId) => {
    setLikedSongs(prev => {
      const next = new Set(prev)
      next.has(songId) ? next.delete(songId) : next.add(songId)
      return next
    })
  }, [])

  const isLiked = useCallback((songId) => likedSongs.has(songId), [likedSongs])

  return (
    <PlayerContext.Provider value={{
      currentSong, isPlaying, progress, volume, isMuted,
      isShuffled, repeatMode, queue,
      playSong, togglePlay, handleNext, handlePrev,
      seek, setVolume, toggleMute, toggleShuffle, cycleRepeat,
      toggleLike, isLiked,
    }}>
      {children}
    </PlayerContext.Provider>
  )
}

export function usePlayer() {
  const ctx = useContext(PlayerContext)
  if (!ctx) throw new Error('usePlayer must be used within PlayerProvider')
  return ctx
}
