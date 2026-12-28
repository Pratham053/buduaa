import { useState, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const arrow = "absolute top-1/2 -translate-y-1/2 rounded-full bg-white p-2 shadow";

export default function Gallery({ p }) {
  const photos = p.images || (p.image ? [p.image] : []);
  const [n, setN] = useState(0);
  const track = useRef(null);

  function go(i) {
    const next = (i + photos.length) % photos.length;
    track.current.scrollTo({ left: next * track.current.clientWidth, behavior: "smooth" });
  }

  if (!photos.length) {
    return (
      <div style={{ background: p.color }} className="flex aspect-[4/5] items-center justify-center rounded-3xl font-display text-5xl">
        {p.name}
      </div>
    );
  }

  return (
    <div>
      <div className="relative">
        <div ref={track}
          onScroll={(e) => setN(Math.round(e.target.scrollLeft / e.target.clientWidth))}
          className="flex aspect-[4/5] snap-x snap-mandatory overflow-x-auto rounded-3xl bg-gray-100 [scrollbar-width:none]">
          {photos.map((src, i) => (
            <img key={src} src={src} alt={`${p.name}, photo ${i + 1}`} className="h-full w-full shrink-0 snap-center object-contain" />
          ))}
        </div>
        {photos.length > 1 && (
          <>
            <button onClick={() => go(n - 1)} aria-label="Previous photo" className={`${arrow} left-3`}><ChevronLeft /></button>
            <button onClick={() => go(n + 1)} aria-label="Next photo" className={`${arrow} right-3`}><ChevronRight /></button>
          </>
        )}
      </div>
      <div className="mt-3 flex gap-3">
        {photos.map((src, i) => (
          <button key={src} onClick={() => go(i)} aria-label={`Show photo ${i + 1}`}
            className={`h-24 w-20 overflow-hidden rounded-xl border-2 ${i === n ? "border-blue" : "border-transparent"}`}>
            <img src={src} alt="" className="h-full w-full object-cover object-top" />
          </button>
        ))}
      </div>
    </div>
  );
}