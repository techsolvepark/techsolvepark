"use client";

import { useEffect, useRef, useState } from "react";
import { ads } from "@/lib/ads";

/**
 * Plays our own video ads one after another, muted, only while on screen.
 * The video file is not requested until the section comes into view.
 * With reduced motion or data saver on, nothing plays until the visitor asks.
 */
export function AdPlayer({ more = false }: { more?: boolean }) {
  const video = useRef<HTMLVideoElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const wanted = useRef(false);
  const visible = useRef(false);
  const [active, setActive] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const ad = ads[active];

  useEffect(() => {
    const player = video.current;
    if (!player) return;
    const saver = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    wanted.current = !saver && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible.current = entry.isIntersecting;
        if (!entry.isIntersecting) player.pause();
        else if (wanted.current) {
          setLoaded(true);
          if (player.src) player.play().catch(() => {});
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(player);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (loaded && wanted.current && visible.current) video.current?.play().catch(() => {});
  }, [active, loaded]);

  const choose = (index: number) => {
    wanted.current = true;
    visible.current = true;
    setLoaded(true);
    if (index === active) {
      if (video.current) video.current.currentTime = 0;
      video.current?.play().catch(() => {});
    } else setActive(index);
  };

  const toggle = () => {
    const player = video.current;
    if (!player) return;
    wanted.current = !playing;
    if (playing) return player.pause();
    if (loaded) player.play().catch(() => {});
    else choose(active);
  };

  const progress = () => {
    const player = video.current;
    if (player?.duration && bar.current)
      bar.current.style.transform = `scaleX(${player.currentTime / player.duration})`;
  };

  return (
    <div className="ads">
      <div>
        <ol className="ad-list">
          {ads.map((item, index) => (
            <li key={item.id}>
              <button type="button" aria-pressed={index === active} onClick={() => choose(index)}>
                <img src={`/ads/${item.id}.webp`} width={540} height={960} loading="lazy" decoding="async" alt="" />
                <span>
                  <strong>{item.title}</strong>
                  <span>{item.goal}</span>
                </span>
                {index === active && <span ref={bar} className="ad-progress" aria-hidden="true" />}
              </button>
            </li>
          ))}
        </ol>
        {more && (
          <a href="/services/#marketing" className="btn btn-paper mt-lg">
            See digital marketing
          </a>
        )}
      </div>
      <figure className="ad-screen">
        <video
          ref={video}
          src={loaded ? `/ads/${ad.id}.mp4` : undefined}
          poster={`/ads/${ad.id}.webp`}
          width={540}
          height={960}
          muted={muted}
          playsInline
          preload="none"
          aria-label={`Video ad: ${ad.title}`}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onTimeUpdate={progress}
          onEnded={() => setActive((index) => (index + 1) % ads.length)}
        />
        <figcaption>
          <button type="button" onClick={toggle}>
            {playing ? "Pause" : "Play"}
          </button>
          <button type="button" onClick={() => setMuted((value) => !value)}>
            {muted ? "Sound on" : "Sound off"}
          </button>
        </figcaption>
      </figure>
    </div>
  );
}
