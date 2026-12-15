'use client'

/**
 * Sanitized Reference Sample: Lock-Screen Media Session Hook + Chapter Parser
 *
 * Wires a standard HTML5 <audio> element to the browser Media Session API so
 * iOS Safari and Android Chrome display post title, author, hero artwork, and
 * play/pause/skip controls right on the lock screen during a train commute.
 */

import { useEffect } from 'react'

export interface AudioChapter {
  title: string
  start: number
}

/**
 * Parse chapter JSON stored in a CMS audio asset's description field:
 *   {"v":1,"chapters":[{"title":"Introduction","start":0},{"title":"Part 1","start":74.8}]}
 * Gracefully returns [] if the asset has no chapter metadata.
 */
export function parseAudioChapters(description?: string | null): AudioChapter[] {
  if (!description || !description.trim().startsWith('{')) return []
  try {
    const parsed = JSON.parse(description) as { chapters?: unknown }
    if (!Array.isArray(parsed.chapters)) return []
    return parsed.chapters
      .filter(
        (c): c is AudioChapter =>
          Boolean(c) &&
          typeof (c as AudioChapter).title === 'string' &&
          Number.isFinite(Number((c as AudioChapter).start))
      )
      .map((c) => ({ title: c.title.trim(), start: Number(c.start) }))
      .sort((a, b) => a.start - b.start)
  } catch {
    return []
  }
}

export function useBlogMediaSession({
  audioRef,
  title,
  author,
  artworkUrl,
  onSeekTo,
}: {
  audioRef: React.RefObject<HTMLAudioElement | null>
  title: string
  author?: string
  artworkUrl?: string | null
  onSeekTo: (seconds: number) => void
}) {
  useEffect(() => {
    if (typeof navigator === 'undefined' || !('mediaSession' in navigator)) {
      return
    }
    const ms = navigator.mediaSession
    if (typeof MediaMetadata !== 'undefined') {
      ms.metadata = new MediaMetadata({
        title,
        artist: author || undefined,
        artwork: artworkUrl ? [{ src: artworkUrl }] : undefined,
      })
    }

    const bind = (
      action: MediaSessionAction,
      handler: MediaSessionActionHandler | null
    ) => {
      try {
        ms.setActionHandler(action, handler)
      } catch {
        // Unsupported Media Session action in this browser
      }
    }

    bind('play', () => void audioRef.current?.play().catch(() => {}))
    bind('pause', () => audioRef.current?.pause())
    bind('seekbackward', (d) =>
      onSeekTo((audioRef.current?.currentTime || 0) - (d.seekOffset || 15))
    )
    bind('seekforward', (d) =>
      onSeekTo((audioRef.current?.currentTime || 0) + (d.seekOffset || 15))
    )

    return () => {
      bind('play', null)
      bind('pause', null)
      bind('seekbackward', null)
      bind('seekforward', null)
    }
  }, [audioRef, title, author, artworkUrl, onSeekTo])
}
