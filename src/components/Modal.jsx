import { X } from 'lucide-react'
import { useEffect, useRef } from 'react'

/**
 * Modal primitive built on the native <dialog> element.
 *
 * The browser provides the focus trap, Escape and the backdrop; this adds the
 * BBC chrome (red top rule, square corners, sticky header) and keeps the page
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
      className="m-auto max-h-[calc(100dvh-3rem)] w-[calc(100%-1.5rem)] max-w-xl overflow-y-auto border border-bbc-border border-t-4 border-t-bbc-red bg-white p-0 backdrop:bg-bbc-black/70"
    >
      <header className="sticky top-0 flex items-start justify-between gap-4 border-b border-bbc-border bg-white px-4 py-3">
        <div className="min-w-0">
          <h2
            id="modal-title"
            className="text-lg font-extrabold tracking-tight text-bbc-black"
          >
            {title}
          </h2>
          {description && (
            <p id="modal-description" className="mt-0.5 text-xs text-bbc-muted">
              {description}
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="-mt-1 -mr-1 inline-flex size-8 shrink-0 items-center justify-center text-bbc-black hover:bg-bbc-grey focus-visible:ring-2 focus-visible:ring-bbc-red/50 focus-visible:outline-none"
        >
          <X size={18} aria-hidden="true" />
        </button>
      </header>

      <div className="px-4 py-4">{children}</div>
    </dialog>
  )
}

export default Modal
