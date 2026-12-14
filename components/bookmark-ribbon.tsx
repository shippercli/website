"use client";

import { useEffect, useRef } from "react";
import styles from "@/app/page.module.css";

export default function BookmarkRibbon() {
  const art = useRef<SVGSVGElement>(null);
  const overlay = useRef<SVGGElement>(null);
  const edge = useRef<SVGLinearGradientElement>(null);
  const roll = useRef<SVGGElement>(null);
  const coil = useRef<SVGPathElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let previous = -1;

    function draw() {
      frame = 0;
      const height = art.current!.getBoundingClientRect().height;
      const remaining = document.documentElement.scrollHeight - window.innerHeight - window.scrollY;
      // Anchor to the page end so even a wrapped mobile footer leaves the
      // bookmark fully unfurled. Use the same path in both directions.
      const travel = height * .72;
      const progress = reduced.matches || remaining <= 1 || !travel
        ? 1 : Math.max(0, 1 - remaining / travel);
      if (progress === previous) return;
      previous = progress;
      const layer = overlay.current!;
      if (progress === 1) {
        layer.setAttribute("visibility", "hidden");
        return;
      }

      // Follow the weave in the original 1086 × 362 artwork. The roll
      // gets thinner as the last layer unwinds into the two pointed tails.
      const x = 830 - 50 * progress + 18 * progress ** 2;
      const y = 94 + 219 * progress;
      const tilt = -10 + 7 * progress;
      const radius = Math.sqrt(1 - progress);
      const position = `translate(${x} ${y}) rotate(${tilt})`;
      edge.current!.setAttribute("gradientTransform", position);
      roll.current!.setAttribute("transform", `${position} scale(${.82 + .14 * progress} ${radius})`);
      coil.current!.setAttribute("transform", `rotate(${-540 * progress})`);
      layer.setAttribute("opacity", String(Math.min(1, (1 - progress) * 18)));
      layer.setAttribute("visibility", "visible");
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(draw);
    }
    const observer = new ResizeObserver(schedule);
    observer.observe(art.current!);
    observer.observe(document.body);
    reduced.addEventListener("change", schedule);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    draw();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      reduced.removeEventListener("change", schedule);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <svg ref={art} className={styles.ribbon} aria-hidden="true"
      viewBox="0 0 1086 362" preserveAspectRatio="none">
      <defs>
        <image id="bookmark-art" href="/bookmark.webp" width="1086" height="362" />
        <linearGradient id="unroll" ref={edge} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="-6" y2="7">
          <stop stopColor="white" stopOpacity="0" />
          <stop offset="1" stopColor="white" />
        </linearGradient>
        <mask id="unrolled-paper" maskUnits="userSpaceOnUse" x="685" y="46" width="315" height="316">
          <rect x="685" y="46" width="315" height="316" fill="url(#unroll)" />
        </mask>
        <linearGradient id="paper-edges">
          <stop stopColor="white" stopOpacity="0" />
          <stop offset=".12" stopColor="white" />
          <stop offset=".8" stopColor="white" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </linearGradient>
        <mask id="paper-patch">
          <rect x="685" y="0" width="315" height="362" fill="url(#paper-edges)" />
        </mask>
        <linearGradient id="satin" x2="0" y2="1">
          <stop stopColor="#041b61" />
          <stop offset=".28" stopColor="#408bff" stopOpacity=".5" />
          <stop offset=".43" stopColor="#9ccaff" stopOpacity=".48" />
          <stop offset=".66" stopColor="#0754d9" stopOpacity=".25" />
          <stop offset="1" stopColor="#031849" />
        </linearGradient>
        <radialGradient id="curl-shadow">
          <stop stopColor="#0d295c" stopOpacity=".5" />
          <stop offset="1" stopColor="#0d295c" stopOpacity="0" />
        </radialGradient>
        <clipPath id="tails">
          <path d="M680 0H965V240H868L862 302 804 242 732 309 738 240H680Z" />
        </clipPath>
        <clipPath id="spool">
          <path d="M-59 -23H59V23H-59C-76 23 -76 -23 -59 -23Z" />
        </clipPath>
      </defs>

      <use href="#bookmark-art" />
      <g ref={overlay} visibility="hidden">
        {/* Continue the paper texture from the right behind the rolled portion. */}
        <g mask="url(#unrolled-paper)">
          <g mask="url(#paper-patch)">
            <use href="#bookmark-art" transform="translate(-1552 0) scale(2.35 1)" />
          </g>
        </g>
        <g clipPath="url(#tails)">
          <g ref={roll}>
            <ellipse cx="5" cy="23" rx="78" ry="20" fill="url(#curl-shadow)" />
            <g clipPath="url(#spool)">
              <use href="#bookmark-art" transform="translate(-1230 -150) scale(1.5 1)" />
              <rect x="-74" y="-23" width="134" height="46" fill="url(#satin)" />
            </g>
            <ellipse cx="59" rx="10" ry="23" fill="#082769" stroke="#4382ec" strokeWidth="1.5" />
            <g transform="translate(59 0) scale(.43 1)">
              <path ref={coil} d="M0 -21C25 -21 25 20 0 20S-23 -14 0 -14 17 12 0 12 -14 -7 0 -7 9 5 0 5"
                stroke="#2d69d7" fill="none" strokeWidth="2.5" />
            </g>
          </g>
        </g>
      </g>
    </svg>
  );
}
