"use client";
import { useState, useRef, useEffect } from "react";
import {
  Menu,
  X,
  Printer,
  Share2,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { LazyMotion, domAnimation, m, useReducedMotion } from "framer-motion";
import type { Site } from "@/lib/content";
export function Reveal({ children }: { children: React.ReactNode }) {
  const reduced = useReducedMotion();
  return (
    <LazyMotion features={domAnimation}>
      <m.div
        initial={false}
        whileInView={reduced ? undefined : { opacity: [0.65, 1], y: [12, 0] }}
        viewport={{ once: true }}
        transition={{ duration: 0.65 }}
      >
        {children}
      </m.div>
    </LazyMotion>
  );
}
export function Mobile({
  children,
  mr,
}: {
  children: React.ReactNode;
  mr: boolean;
}) {
  const [open, set] = useState(false);
  return (
    <div
      className="mobile"
      onKeyDown={(e) => {
        if (e.key === "Escape") set(false);
      }}
    >
      <button
        aria-expanded={open}
        aria-label={mr ? "मेनू" : "Menu"}
        onClick={() => set(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
      {open && <nav onClick={() => set(false)}>{children}</nav>}
    </div>
  );
}
export function Print({
  mr,
  article = false,
}: {
  mr: boolean;
  article?: boolean;
}) {
  const [message, set] = useState("");
  return (
    <div className="flex flex-wrap items-center gap-6 noPrint">
      <button onClick={() => window.print()}>
        <Printer size={17} />
        {mr ? "मुद्रण / PDF" : "Print / Save PDF"}
      </button>
      {article && (
        <button
          onClick={async () => {
            try {
              if (navigator.share)
                await navigator.share({
                  url: location.href,
                  title: document.title,
                });
              else {
                await navigator.clipboard.writeText(location.href);
                set(mr ? "दुवा कॉपी केला" : "Link copied");
              }
            } catch {
              set(location.href);
            }
          }}
        >
          <Share2 size={17} />
          {mr ? "शेअर करा" : "Share"}
        </button>
      )}
      {message}
    </div>
  );
}
export function Notice({ text, mr }: { text: string; mr: boolean }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    try {
      if (sessionStorage.getItem("notice") === text) return;
    } catch {}
    ref.current?.showModal();
  }, [text]);
  return (
    <dialog ref={ref} onCancel={(e) => e.preventDefault()}>
      <h2>{mr ? "कायदेशीर सूचना" : "Legal disclaimer"}</h2>
      <p>{text}</p>
      <button
        className="btn"
        onClick={() => {
          try {
            sessionStorage.setItem("notice", text);
          } catch {}
          ref.current?.close();
        }}
      >
        {mr ? "मला समजले" : "I understand"}
      </button>{" "}
      <a href="about:blank">{mr ? "बाहेर पडा" : "Exit"}</a>
    </dialog>
  );
}
export function Gallery({
  items,
  mr,
}: {
  items: Site["gallery"];
  mr: boolean;
}) {
  const [i, set] = useState(0),
    dialog = useRef<HTMLDialogElement>(null),
    lang = mr ? "mr" : "en";
  const move = (n: number) => set((i + n + items.length) % items.length);
  return (
    <>
      <div className="columns-1 sm:columns-2 lg:columns-3">
        {items.map((x, j) => (
          <button
            key={x.image}
            className="photo"
            onClick={() => {
              set(j);
              dialog.current?.showModal();
            }}
          >
            <Photo id={x.image} alt={x.caption[lang]} />
            {x.caption[lang]}
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") move(1);
          if (e.key === "ArrowLeft") move(-1);
        }}
      >
        <div className="flex justify-between">
          <button
            aria-label={mr ? "मागील" : "Previous"}
            onClick={() => move(-1)}
          >
            <ChevronLeft />
          </button>
          <button
            aria-label={mr ? "बंद" : "Close"}
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>
          <button aria-label={mr ? "पुढील" : "Next"} onClick={() => move(1)}>
            <ChevronRight />
          </button>
        </div>
        <Photo id={items[i].image} alt={items[i].caption[lang]} />
        {items[i].caption[lang]}
      </dialog>
    </>
  );
}
export function Photo({ id, alt }: { id: string; alt: string }) {
  // Images are optimized locally before publishing.
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={id} alt={alt} loading="lazy" />;
}
