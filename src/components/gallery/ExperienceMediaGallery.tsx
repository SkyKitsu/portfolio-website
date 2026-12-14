import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  Expand,
  Film,
  Maximize2,
  Pause,
  Play,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import type { ExperienceMediaItem, ProjectAsset } from '@/types/portfolio';
import { useLanguage } from '@/hooks/useLanguage';
import { tLoc } from '@/lib/localize';
import { GalleryLightbox } from './GalleryLightbox';

interface ExperienceMediaGalleryProps {
  items: ExperienceMediaItem[];
  compactInline?: boolean;
}

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function ExperienceMediaGallery({
  items,
  compactInline = false,
}: ExperienceMediaGalleryProps) {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const [activeImageIndex, setActiveImageIndex] = useState<number | null>(null);
  const [activeVideo, setActiveVideo] = useState<ExperienceMediaItem | null>(null);

  const imageItems = useMemo(() => items.filter((item) => item.type === 'image'), [items]);

  const lightboxAssets: ProjectAsset[] = useMemo(
    () =>
      imageItems.map((img) => ({
        id: img.id,
        src: img.src,
        alt: img.alt,
        caption: img.caption,
        variant: 'photo',
      })),
    [imageItems]
  );

  const openImageById = (id: string) => {
    const idx = imageItems.findIndex((item) => item.id === id);
    if (idx !== -1) {
      setActiveImageIndex(idx);
    }
  };

  const gridClassName = useMemo(() => {
    if (compactInline || items.length === 1) {
      return 'grid-cols-1';
    }
    if (items.length === 2) {
      return 'grid-cols-1 sm:grid-cols-2 max-w-2xl';
    }
    if (items.length === 3) {
      return 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';
    }
    return 'grid-cols-2 lg:grid-cols-4';
  }, [compactInline, items.length]);

  return (
    <div
      className={
        compactInline
          ? 'mt-4 border-t border-[var(--border-subtle)] pt-3.5 md:mt-0 md:border-t-0 md:pt-0'
          : 'mt-4 border-t border-[var(--border-subtle)] pt-3.5'
      }
    >
      <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
        {t('experience.activityDocumentation')}
      </p>

      <div className={`mt-2.5 grid gap-3 ${gridClassName}`}>
        {items.map((item) =>
          item.type === 'image' ? (
            <figure
              key={item.id}
              className="hover-lift group flex h-full flex-col overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)]"
            >
              <button
                type="button"
                onClick={() => openImageById(item.id)}
                aria-label={`${t('experience.openMedia')}: ${tLoc(item.caption, language)}`}
                className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden bg-[var(--bg-elevated)] cursor-zoom-in focus:outline-none"
              >
                <img
                  src={item.src}
                  alt={tLoc(item.alt, language)}
                  loading="lazy"
                  className={`h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.03] ${
                    item.focalClassName ?? 'object-center'
                  }`}
                />
                <span
                  aria-hidden="true"
                  className="absolute right-2 top-2 inline-flex h-7 w-7 items-center justify-center rounded border border-white/20 bg-black/65 text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
                >
                  <Expand className="h-3.5 w-3.5" />
                </span>
              </button>
              <figcaption className="flex-1 border-t border-[var(--border-subtle)] px-2.5 py-2 text-xs leading-snug text-[var(--text-secondary)]">
                {tLoc(item.caption, language)}
              </figcaption>
            </figure>
          ) : (
            <figure
              key={item.id}
              className="hover-lift group flex h-full flex-col overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)]"
            >
              <button
                type="button"
                onClick={() => setActiveVideo(item)}
                aria-label={`${t('experience.playVideo')}: ${tLoc(item.caption, language)}`}
                className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden bg-[var(--bg-elevated)] cursor-pointer focus:outline-none"
              >
                {item.poster && (
                  <img
                    src={item.poster}
                    alt={tLoc(item.alt, language)}
                    loading="lazy"
                    className={`absolute inset-0 h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.03] ${
                      item.focalClassName ?? 'object-center'
                    }`}
                  />
                )}
                <span
                  aria-hidden="true"
                  className={`absolute inset-0 transition-colors ${
                    item.poster
                      ? 'bg-black/35 group-hover:bg-black/45'
                      : 'bg-[var(--bg-elevated)]'
                  }`}
                />
                <span
                  aria-hidden="true"
                  className="relative z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/60 bg-black/65 text-white shadow-md backdrop-blur-xs transition-all duration-200 group-hover:scale-105 group-hover:border-[var(--accent-primary)] group-hover:bg-[var(--accent-primary)]"
                >
                  <Play className="ml-0.5 h-4 w-4 fill-current" />
                </span>
                <span className="absolute left-2 top-2 z-10 inline-flex items-center gap-1 rounded border border-white/20 bg-black/65 px-2 py-0.5 font-mono text-[10px] font-medium text-white backdrop-blur-xs">
                  <Film className="h-3 w-3" aria-hidden="true" />
                  <span>{t('experience.videoBadge')}</span>
                </span>
              </button>
              <figcaption className="flex-1 border-t border-[var(--border-subtle)] px-2.5 py-2 text-xs leading-snug text-[var(--text-secondary)]">
                {tLoc(item.caption, language)}
              </figcaption>
            </figure>
          )
        )}
      </div>

      {/* Image Lightbox */}
      <GalleryLightbox
        items={lightboxAssets}
        activeIndex={activeImageIndex}
        onClose={() => setActiveImageIndex(null)}
        onChangeIndex={setActiveImageIndex}
      />

      {/* Video Player Modal */}
      <ExperienceVideoModal
        video={activeVideo}
        onClose={() => setActiveVideo(null)}
      />
    </div>
  );
}

interface ExperienceVideoModalProps {
  video: ExperienceMediaItem | null;
  onClose: () => void;
}

function ExperienceVideoModal({ video, onClose }: ExperienceVideoModalProps) {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const prefersReduced = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(1);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const stopAndClose = useCallback(() => {
    const el = videoRef.current;
    if (el) {
      el.pause();
      el.currentTime = 0;
    }
    setIsPlaying(false);
    setCurrentTime(0);
    onClose();
  }, [onClose]);

  useEffect(() => {
    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(0);

    const el = videoRef.current;
    return () => {
      if (el) {
        el.pause();
      }
    };
  }, [video]);

  useEffect(() => {
    if (!video) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        stopAndClose();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [video, stopAndClose]);

  const togglePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      void el.play();
    } else {
      el.pause();
    }
  };

  const toggleMute = () => {
    const el = videoRef.current;
    if (!el) return;
    const nextMuted = !el.muted;
    el.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  const handleVolumeChange = (nextVol: number) => {
    const el = videoRef.current;
    if (!el) return;
    el.volume = nextVol;
    el.muted = nextVol === 0;
    setVolume(nextVol);
    setIsMuted(nextVol === 0);
  };

  const handleSeek = (nextTime: number) => {
    const el = videoRef.current;
    if (!el) return;
    el.currentTime = nextTime;
    setCurrentTime(nextTime);
  };

  const handleFullscreen = () => {
    const el = videoRef.current;
    if (!el) return;
    if (document.fullscreenElement) {
      void document.exitFullscreen();
    } else if (el.requestFullscreen) {
      void el.requestFullscreen();
    }
  };

  return (
    <AnimatePresence>
      {video && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={tLoc(video.caption, language)}
          initial={prefersReduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:p-6 backdrop-blur-sm"
          onClick={stopAndClose}
        >
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="flex max-h-[90dvh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-white/15 bg-[#0D1117] text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-4 py-3 sm:px-5">
              <div className="min-w-0">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#3FB950]">
                  {t('experience.videoBadge')}
                </p>
                <p className="truncate text-sm font-medium text-white">
                  {tLoc(video.caption, language)}
                </p>
              </div>
              <button
                type="button"
                onClick={stopAndClose}
                aria-label={t('common.close')}
                className="btn-interactive inline-flex h-11 w-11 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-md border border-white/15 bg-white/10 text-white hover:bg-white/20 cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Video Element — No Autoplay */}
            <div className="relative flex items-center justify-center bg-black">
              <video
                ref={videoRef}
                key={video.src}
                src={video.src}
                poster={video.poster}
                preload="metadata"
                playsInline
                onClick={togglePlay}
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                onEnded={() => setIsPlaying(false)}
                onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
                onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
                onVolumeChange={(e) => {
                  setIsMuted(e.currentTarget.muted);
                  setVolume(e.currentTarget.volume);
                }}
                className="max-h-[62dvh] w-full cursor-pointer object-contain"
              >
                <track kind="captions" label={tLoc(video.caption, language)} />
              </video>
            </div>

            {/* Accessible Custom Controls Bar */}
            <div className="flex flex-col gap-2.5 border-t border-white/10 bg-[#161B22] px-4 py-3 sm:px-5">
              {/* Progress Bar */}
              <div className="flex items-center gap-3">
                <span className="font-mono text-[11px] text-white/75 tabular-nums">
                  {formatTime(currentTime)}
                </span>
                <input
                  type="range"
                  min={0}
                  max={duration > 0 ? duration : 0}
                  step={0.1}
                  value={currentTime}
                  aria-label="Video progress"
                  onChange={(e) => handleSeek(Number(e.target.value))}
                  className="h-1.5 flex-1 cursor-pointer accent-[#3FB950]"
                />
                <span className="font-mono text-[11px] text-white/75 tabular-nums">
                  {formatTime(duration)}
                </span>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={togglePlay}
                    aria-label={isPlaying ? 'Pause' : 'Play'}
                    className="inline-flex h-9 items-center gap-1.5 rounded-md bg-[#3FB950] px-3 text-xs font-semibold text-[#0D1117] transition-opacity hover:opacity-90 cursor-pointer"
                  >
                    {isPlaying ? (
                      <>
                        <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Pause</span>
                      </>
                    ) : (
                      <>
                        <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                        <span>Play</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={toggleMute}
                    aria-label={isMuted ? 'Unmute' : 'Mute'}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/15 bg-white/5 text-white transition-colors hover:bg-white/15 cursor-pointer"
                  >
                    {isMuted || volume === 0 ? (
                      <VolumeX className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Volume2 className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>

                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.05}
                    value={isMuted ? 0 : volume}
                    aria-label="Volume"
                    onChange={(e) => handleVolumeChange(Number(e.target.value))}
                    className="h-1.5 w-20 cursor-pointer accent-[#3FB950]"
                  />
                </div>

                <button
                  type="button"
                  onClick={handleFullscreen}
                  aria-label="Fullscreen"
                  className="btn-interactive inline-flex h-9 items-center gap-1.5 rounded-md border border-white/15 bg-white/5 px-3 font-mono text-xs text-white hover:bg-white/15 cursor-pointer"
                >
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Fullscreen</span>
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
