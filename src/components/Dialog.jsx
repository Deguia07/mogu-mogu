import { useEffect, useRef } from 'react'

// Native <dialog>: Escape, focus trapping and focus return come from the browser.
export default function Dialog({ open, onClose, label, className, style, children }) {
  const ref = useRef(null)

  useEffect(() => {
    const dialog = ref.current
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog
      ref={ref}
      className={className}
      style={style}
      aria-label={label}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
    >
      {open && (
        <div className="dialog-body">
          <button type="button" className="icon-btn dialog-close" aria-label="Close" onClick={onClose}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6 18 18M18 6 6 18" /></svg>
          </button>
          {children}
        </div>
      )}
    </dialog>
  )
}
