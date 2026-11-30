import { X } from 'lucide-react'
import { useEffect, useRef } from 'react'

/**
 * Modal primitive built on the native <dialog> element.
 *
 * The browser provides the focus trap, Escape and the backdrop; this adds the
 * card chrome (ink outline, rounded corners, sticky header) and keeps the page
 * from scrolling behind the panel.
 */
function Modal({ title, description, onClose, children }) {
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    const previousOverflow = document.body.style.overflow

    if (dialog && !dialog.open) dialog.showModal()
    document.body.style.overflow = 'hidden'

    // showModal() applies its own focus target right after opening, so the
    // field is focused on the next tick.
    const timer = setTimeout(() => {
      const field =
        dialog?.querySelector('[data-autofocus]') ??
        dialog?.querySelector('input, select, textarea')
      field?.focus()
    }, 0)

    return () => {
      clearTimeout(timer)
      document.body.style.overflow = previousOverflow
      if (dialog?.open) dialog.close()
    }
  }, [])

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="modal-title"
      aria-describedby={description ? 'modal-description' : undefined}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={(event) => {
        if (event.target === dialogRef.current) onClose()
      }}
      className="m-auto max-h-[calc(100dvh-3rem)] w-[calc(100%-1.5rem)] max-w-xl overflow-y-auto rounded-3xl border-2 border-ink bg-card p-0 backdrop:bg-ink/40"
    >
      <header className="sticky top-0 flex items-start justify-between gap-4 border-b-2 border-ink/10 bg-card px-5 py-4">
        <div className="min-w-0">
          <h2
            id="modal-title"
            className="text-lg font-black tracking-tight text-ink"
          >
            {title}
          </h2>
          {description && (
            <p id="modal-description" className="mt-0.5 text-xs text-muted">
              {description}
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="-mt-1 -mr-1 inline-flex size-8 shrink-0 items-center justify-center rounded-full text-ink hover:bg-pink-soft focus-visible:ring-2 focus-visible:ring-flare/40 focus-visible:outline-none"
        >
          <X size={18} aria-hidden="true" />
        </button>
      </header>

      <div className="px-5 py-5">{children}</div>
    </dialog>
  )
}

export default Modal
