"use client";

import { useEffect, useRef } from "react";
import styles from "@/app/page.module.css";

export default function BookmarkRibbon() {
  const art = useRef<SVGSVGElement>(null);
  const overlay = useRef<SVGGElement>(null);
  const edge = useRef<SVGLinearGradientElement>(null);
  const flight = useRef<SVGGElement>(null);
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
      const travel = height * .96;
      const progress = reduced.matches || remaining <= 1 || !travel
        ? 1 : Math.max(0, 1 - remaining / travel);
      if (progress === previous) return;
      previous = progress;
      const paper = overlay.current!;
      const spool = flight.current!;
      paper.setAttribute("visibility", progress < 1 ? "visible" : "hidden");
      spool.setAttribute("visibility", progress > 0 && progress < 1 ? "visible" : "hidden");
      if (progress === 1) return;

      // The first third of the scroll carries the roll over the paper.
      // Switch clipping planes at the apex, when the roll clears the edge.
      const jump = Math.min(1, progress * 3);
      const drop = Math.max(0, (progress * 3 - 1) / 2);
      const behind = jump < .5;
      spool.setAttribute("clip-path", behind ? "url(#behind-page)" : "url(#tails)");

      // Coordinates follow the weave in the original 1086 × 362 artwork.
      const x = 878 - 48 * jump - 50 * drop + 18 * drop ** 2;
      const y = 94 - 364 * jump * (1 - jump) + 219 * drop;
      const tilt = -15 + 5 * jump + 10 * Math.sin(Math.PI * jump) + 7 * drop;
      const position = `translate(${x} ${y}) rotate(${tilt})`;
      const width = .7 + .12 * jump + .14 * drop;
      const radius = Math.sqrt(1 - drop);
      const opacity = String(Math.min(1, (1 - drop) * 18));
      edge.current!.setAttribute("gradientTransform", behind ? "translate(0 -20)" : position);
      roll.current!.setAttribute("transform", `${position} scale(${width} ${radius})`);
      coil.current!.setAttribute("transform", `rotate(${180 * (1 - jump) - 540 * drop})`);
      paper.setAttribute("opacity", opacity);
      spool.setAttribute("opacity", opacity);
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
        <linearGradient id="page-top" x2="0" y2=".33">
          <stop stopColor="white" stopOpacity="0" />
          <stop offset=".2" stopColor="white" stopOpacity=".09" />
          <stop offset=".8" stopColor="white" stopOpacity=".92" />
          <stop offset="1" stopColor="white" />
        </linearGradient>
        <linearGradient id="page-side" x2=".8" y2=".2">
          <stop stopOpacity="1" />
          <stop offset=".62" stopOpacity=".87" />
          <stop offset="1" stopOpacity="0" />
        </linearGradient>
        {/* Keep the blue cloth saturated while tinting the white paper. */}
        <filter id="night-pages" colorInterpolationFilters="sRGB">
          <feComponentTransfer result="paper">
            <feFuncR type="gamma" amplitude=".32" exponent="10" offset=".03" />
            <feFuncG type="gamma" amplitude=".44" exponent="10" offset=".065" />
            <feFuncB type="gamma" amplitude=".52" exponent="10" offset=".12" />
          </feComponentTransfer>
          <feColorMatrix in="SourceGraphic" result="cloth" values="
            -.1 0 .1 0 0
            -.6 0 .6 0 -.09
            -1.6 0 1.6 0 -.24
             0 0 0 1 0" />
          <feBlend in="paper" in2="cloth" mode="screen" />
        </filter>
        <mask id="page-fade" maskUnits="userSpaceOnUse" x="0" y="0" width="1086" height="362">
          <rect width="1086" height="362" fill="url(#page-top)" />
          <rect className={styles.pageShade} width="1086" height="362" fill="url(#page-side)" />
        </mask>
        <linearGradient id="unroll" ref={edge} gradientTransform="translate(0 -20)"
          gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="-6" y2="7">
          <stop stopColor="white" stopOpacity="0" />
          <stop offset="1" stopColor="white" />
        </linearGradient>
        <mask id="unrolled-paper" maskUnits="userSpaceOnUse" x="685" y="0" width="315" height="362">
          <rect x="685" y="0" width="315" height="362" fill="url(#unroll)" />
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
        <clipPath id="behind-page">
          <path d="M685 111V-50H1000V25Z" />
        </clipPath>
        <clipPath id="tails">
          <path d="M680 -50H965V240H868L862 302 804 242 732 309 738 240H680Z" />
        </clipPath>
        <clipPath id="spool">
          <path d="M-59 -23H59V23H-59C-76 23 -76 -23 -59 -23Z" />
        </clipPath>
      </defs>

      <g mask="url(#page-fade)">
        <use href="#bookmark-art" />
        {/* Continue both sides of the diagonal page edge over the hidden fabric. */}
        <g ref={overlay} className={styles.pageCover} mask="url(#unrolled-paper)">
          <g mask="url(#paper-patch)">
            <use href="#bookmark-art" transform="translate(-1552 0) scale(2.35 1)" />
            <g clipPath="url(#behind-page)">
              <use href="#bookmark-art" x="480" />
            </g>
            <path d="M685 111L1000 25" stroke="white" strokeWidth="2" />
          </g>
        </g>
      </g>
      <g ref={flight} visibility="hidden">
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
    </svg>
  );
}
