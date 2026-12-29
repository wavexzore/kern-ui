import { useState, type ReactNode } from 'react'

export type CarouselProps = { slides: Array<{ id: string; content: ReactNode; label: string }>; label: string; loop?: boolean }
export function Carousel({ slides, label, loop }: CarouselProps) {
  const [index, setIndex] = useState(0)
  const go = (next: number) => setIndex(loop ? (next + slides.length) % slides.length : Math.min(slides.length - 1, Math.max(0, next)))
  return (
    <section className="kern-carousel" aria-roledescription="carousel" aria-label={label}>
      <div className="kern-carousel__viewport" aria-live="polite">
        {slides.map((slide, i) => (
          <div key={slide.id} className="kern-carousel__slide" role="group" aria-roledescription="slide" aria-label={`${i + 1} / ${slides.length}`} hidden={i !== index}>
            {slide.content}
          </div>
        ))}
      </div>
      <div className="kern-carousel__controls">
        <button type="button" className="kern-trigger" data-variant="default" data-size="sm" aria-label="上一张" onClick={() => go(index - 1)} disabled={!loop && index === 0}>←</button>
        <div className="kern-carousel__dots">
          {slides.map((slide, i) => (
            <button key={slide.id} type="button" className="kern-carousel__dot" data-active={i === index ? '' : undefined} aria-label={slide.label} aria-current={i === index ? 'true' : undefined} onClick={() => go(i)} />
          ))}
        </div>
        <button type="button" className="kern-trigger" data-variant="default" data-size="sm" aria-label="下一张" onClick={() => go(index + 1)} disabled={!loop && index === slides.length - 1}>→</button>
      </div>
    </section>
  )
}
