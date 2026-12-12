"use client";

import { useState } from "react";
import { Reveal } from "./Reveal";
import { Icon } from "./Icon";

const VIDEO_ID = "8k8C1XzfzCE";

export function VideoMoment() {
  const [playing, setPlaying] = useState(false);

  return (
    <Reveal>
      <div className="w-full">
        <div className="frame relative aspect-video">
          {playing ? (
            <iframe
              className="block h-full w-full"
              src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?autoplay=1&rel=0`}
              title="A little film for our trip"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          ) : (
            <button
              onClick={() => setPlaying(true)}
              className="group relative h-full w-full"
              aria-label="Play the video"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`https://i.ytimg.com/vi/${VIDEO_ID}/maxresdefault.jpg`}
                alt="Video preview"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                loading="lazy"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src = `https://i.ytimg.com/vi/${VIDEO_ID}/hqdefault.jpg`;
                }}
              />
              <span className="absolute inset-0 bg-ink/20" />
              <span className="glass absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full text-wine transition-transform duration-200 group-hover:scale-105">
                <Icon name="play" size={24} />
              </span>
            </button>
          )}
        </div>
      </div>
    </Reveal>
  );
}
