import { useEffect, useRef, useState } from 'react'

export default function Gallery({ title, images, onClose }) {
  const [i, setI] = useState(0)
  const ref = useRef(null)
  const touchX = useRef(0)
  const move = (step) => setI((n) => (n + step + images.length) % images.length)

  useEffect(() => { ref.current.showModal() }, [])

  return (
    <dialog
      ref={ref} className="gallery" onClose={onClose}
      onKeyDown={(e) => { if (e.key === 'ArrowRight') move(1); if (e.key === 'ArrowLeft') move(-1) }}
      onTouchStart={(e) => { touchX.current = e.touches[0].clientX }}
      onTouchEnd={(e) => { const d = e.changedTouches[0].clientX - touchX.current; if (Math.abs(d) > 50) move(d < 0 ? 1 : -1) }}
    >
      <header>
        <strong>{title}</strong>
        <button className="btn ghost" onClick={() => ref.current.close()}>Close</button>
      </header>
      <img src={images[i].src} alt={images[i].caption} />
      <footer>
        <button className="btn ghost" onClick={() => move(-1)}>Previous</button>
        <span>{images[i].caption} ({i + 1}/{images.length})</span>
        <button className="btn ghost" onClick={() => move(1)}>Next</button>
      </footer>
    </dialog>
  )
}
