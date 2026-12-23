import { useEffect, useRef } from "react";
import { finePointer, reducedMotion, useInView } from "../lib/motion";

/**
 * The media inside a project card: a browser frame with the project's own
 * address bar. Where a deployed site could be recorded, the recording plays
 * once the card is on screen; everywhere else the frame holds a still of the
 * real interface, and the still is what touch devices and reduced-motion
 * readers get either way.
 */
export default function ProjectMedia({ project, eager = false, chrome = true }) {
  const frameRef = useRef(null);
  const videoRef = useRef(null);
  const near = useInView(frameRef, { once: true, margin: "320px" });
  const media = project.preview || {};
  const canPlay = Boolean(media.mp4 || media.webm);
  const tall = Boolean(media.tall);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !near || !canPlay) return;
    if (reducedMotion() || !finePointer()) return;
    const attempt = video.play();
    if (attempt && typeof attempt.catch === "function") attempt.catch(() => {});
  }, [near, canPlay]);

  return (
    <figure className="frame" ref={frameRef}>
      {chrome ? (
        <div className="frame-bar" aria-hidden="true">
          <span className="frame-dots">
            <i />
            <i />
            <i />
          </span>
          <span className="frame-url">{project.bar}</span>
          <span className="frame-badge">{project.badge}</span>
        </div>
      ) : null}

      <div
        className={tall ? "frame-view frame-view--scroll" : "frame-view"}
        data-play={tall && near ? "true" : "false"}
      >
        {canPlay ? (
          <video
            ref={videoRef}
            className="frame-video"
            poster={media.poster}
            muted
            loop
            playsInline
            preload="none"
            aria-hidden="true"
            tabIndex={-1}
          >
            {media.webm ? <source src={media.webm} type="video/webm" /> : null}
            {media.mp4 ? <source src={media.mp4} type="video/mp4" /> : null}
          </video>
        ) : (
          <img
            className="frame-img"
            src={media.poster}
            alt={project.alt}
            loading={eager ? "eager" : "lazy"}
            decoding="async"
            width="1600"
            height="1000"
          />
        )}
      </div>
    </figure>
  );
}
