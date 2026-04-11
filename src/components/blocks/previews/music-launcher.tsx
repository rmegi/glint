import { useEffect, useState } from 'react'
const titleText = 'text-lg font-semibold tracking-tight text-[rgba(67,50,44,0.94)] dark:text-[rgba(231,237,244,0.9)]'

const widgetCardClass =
  'relative overflow-hidden rounded-[1.75rem] border border-[rgba(238,223,211,0.45)] bg-[rgba(173,149,132,0.28)] p-4 shadow-[0_22px_38px_-30px_rgba(70,53,45,0.45)] backdrop-blur-[20px] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-[rgba(245,232,222,0.58)] hover:shadow-[0_28px_42px_-28px_rgba(76,58,49,0.52)] active:translate-y-0 active:shadow-[inset_0_2px_8px_rgba(72,54,47,0.2)] dark:border-[rgba(180,192,206,0.3)] dark:bg-[rgba(31,36,43,0.62)]'

const trackList = [
  { id: 'track-1', title: 'Dust in the Dawn', artist: 'M.W. Ensemble', length: 222 },
  { id: 'track-2', title: 'Velvet Morning', artist: 'North Archive', length: 214 },
  { id: 'track-3', title: 'Quiet Fires', artist: 'Cinder Club', length: 236 },
]

export const MusicLauncherPreview = () => {
  const [activeTrackId, setActiveTrackId] = useState(trackList[0].id)
  const [isPlaying, setIsPlaying] = useState(false)
  const [progress, setProgress] = useState(34)
  const activeTrack = trackList.find((track) => track.id === activeTrackId) ?? trackList[0]

  useEffect(() => {
    if (!isPlaying) {
      return
    }

    const timerId = window.setInterval(() => {
      setProgress((currentValue) => (currentValue >= 100 ? 0 : currentValue + 1))
    }, 900)

    return () => window.clearInterval(timerId)
  }, [isPlaying])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const playedSeconds = Math.floor((activeTrack.length * progress) / 100)

  return (
    <div className="grid max-w-md gap-3">
      <h3 className={titleText}>Music Launcher</h3>

      <article className={widgetCardClass}>
        <div className="pointer-events-none absolute inset-x-6 top-0 h-px bg-white/35 dark:bg-white/15" />
        <div className="grid min-h-[14.5rem] grid-rows-[auto_1fr_auto] gap-4 rounded-[1.55rem] border border-[rgba(236,220,208,0.34)] bg-[rgba(236,223,212,0.28)] p-4 backdrop-blur-[18px] dark:border-[rgba(168,179,193,0.2)] dark:bg-[rgba(62,70,82,0.32)]">
          <header className="grid grid-cols-[3.4rem_1fr_auto] items-start gap-3">
            <div className="h-14 w-14 rounded-2xl border border-[rgba(232,212,200,0.42)] bg-[linear-gradient(145deg,rgba(201,173,158,0.72),rgba(152,123,110,0.72))] shadow-[inset_0_1px_0_rgba(255,255,255,0.26)] dark:border-[rgba(182,194,208,0.28)]" />
            <div className="pt-0.5">
              <p className="text-sm font-semibold tracking-tight text-[rgba(63,49,45,0.92)] dark:text-[rgba(236,241,247,0.92)]">
                {activeTrack.title}
              </p>
              <p className="mt-0.5 text-xs text-[rgba(97,77,71,0.75)] dark:text-[rgba(194,206,218,0.72)]">{activeTrack.artist}</p>
            </div>
            <button
              className="h-7 w-7 rounded-full border border-[rgba(233,214,202,0.45)] bg-[rgba(248,239,233,0.42)] text-[11px] text-[rgba(90,70,64,0.78)] transition-colors duration-200 hover:bg-[rgba(248,239,233,0.58)] dark:border-[rgba(176,187,201,0.26)] dark:bg-[rgba(34,40,48,0.66)] dark:text-[rgba(202,214,226,0.78)]"
              type="button"
            >
              ◌
            </button>
          </header>

          <div className="grid content-center gap-2">
            <div className="h-1.5 rounded-full bg-[rgba(248,239,233,0.45)] dark:bg-[rgba(45,52,62,0.68)]">
              <div
                className="h-full rounded-full bg-[rgba(146,112,100,0.58)] transition-all duration-200"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-[11px] text-[rgba(99,76,70,0.72)] dark:text-[rgba(186,199,212,0.68)]">
              <span>{formatTime(playedSeconds)}</span>
              <span>{formatTime(activeTrack.length)}</span>
            </div>
          </div>

          <footer className="grid grid-cols-[auto_1fr_auto] items-center gap-2">
            <button
              className="rounded-full border border-[rgba(233,214,202,0.38)] bg-[rgba(248,239,233,0.34)] px-3 py-1.5 text-[12px] text-[rgba(85,66,60,0.78)] transition-all duration-200 hover:bg-[rgba(248,239,233,0.5)] active:shadow-[inset_0_2px_6px_rgba(70,50,43,0.22)] dark:border-[rgba(176,187,201,0.26)] dark:bg-[rgba(34,40,48,0.64)] dark:text-[rgba(197,208,220,0.74)]"
              onClick={() => {
                const currentIndex = trackList.findIndex((track) => track.id === activeTrackId)
                const previousIndex = (currentIndex - 1 + trackList.length) % trackList.length
                setActiveTrackId(trackList[previousIndex].id)
                setProgress(0)
              }}
              type="button"
            >
              ‹‹
            </button>
            <button
              className="rounded-full border border-[rgba(233,214,202,0.42)] bg-[rgba(248,239,233,0.44)] px-4 py-1.5 text-[12px] font-medium text-[rgba(83,63,57,0.86)] transition-all duration-200 hover:bg-[rgba(248,239,233,0.6)] active:shadow-[inset_0_2px_6px_rgba(70,50,43,0.24)] dark:border-[rgba(179,190,204,0.28)] dark:bg-[rgba(52,60,71,0.72)] dark:text-[rgba(222,231,241,0.86)]"
              onClick={() => setIsPlaying((value) => !value)}
              type="button"
            >
              {isPlaying ? 'Pause' : 'Play'}
            </button>
            <button
              className="rounded-full border border-[rgba(233,214,202,0.38)] bg-[rgba(248,239,233,0.34)] px-3 py-1.5 text-[12px] text-[rgba(85,66,60,0.78)] transition-all duration-200 hover:bg-[rgba(248,239,233,0.5)] active:shadow-[inset_0_2px_6px_rgba(70,50,43,0.22)] dark:border-[rgba(176,187,201,0.26)] dark:bg-[rgba(34,40,48,0.64)] dark:text-[rgba(197,208,220,0.74)]"
              onClick={() => {
                const currentIndex = trackList.findIndex((track) => track.id === activeTrackId)
                const nextIndex = (currentIndex + 1) % trackList.length
                setActiveTrackId(trackList[nextIndex].id)
                setProgress(0)
              }}
              type="button"
            >
              ››
            </button>
          </footer>
        </div>
      </article>

      <div className="grid gap-2">
        {trackList.map((track) => (
          <button
            className={`rounded-2xl border px-3 py-2 text-left transition-colors duration-200 ${
              activeTrackId === track.id
                ? 'border-[rgba(233,214,202,0.6)] bg-[rgba(245,234,226,0.58)] text-[rgba(73,55,49,0.9)] dark:border-[rgba(186,197,211,0.34)] dark:bg-[rgba(48,55,65,0.72)] dark:text-[rgba(233,238,244,0.9)]'
                : 'border-[rgba(233,214,202,0.38)] bg-[rgba(245,234,226,0.38)] text-[rgba(96,75,68,0.76)] dark:border-[rgba(173,184,197,0.24)] dark:bg-[rgba(34,39,47,0.58)] dark:text-[rgba(197,208,220,0.74)]'
            }`}
            key={track.id}
            onClick={() => {
              setActiveTrackId(track.id)
              setProgress(0)
            }}
            type="button"
          >
            <p className="text-sm font-semibold">{track.title}</p>
            <p className="text-xs opacity-80">{track.artist}</p>
          </button>
        ))}
      </div>
    </div>
  )
}
