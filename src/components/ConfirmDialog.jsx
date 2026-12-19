import { useState } from 'react'
import { Loader2, AlertTriangle } from 'lucide-react'
import Modal from './Modal.jsx'

// Asks for confirmation before deleting. `onConfirm` must return a promise and throw on failure.
export default function ConfirmDialog({ contact, onConfirm, onClose }) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const handleConfirm = async () => {
    if (busy) return
    setBusy(true)
    setError('')
    try {
      await onConfirm()
    } catch (err) {
      setError(err.message || 'Could not delete the contact.')
      setBusy(false)
    }
  }

  return (
    <Modal title="Delete contact" onClose={busy ? () => {} : onClose} maxWidth="max-w-md">
      <div className="flex gap-3 px-5 py-5">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-50 text-red-600">
          <AlertTriangle className="h-5 w-5" />
        </span>
        <div>
          <p className="text-sm text-ink">
            Delete <strong>{contact.name}</strong>? This removes the contact from the database and cannot be undone.
          </p>
          {error && (
            <p role="alert" className="mt-3 rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">
              {error}
            </p>
          )}
        </div>
      </div>
      <div className="flex justify-end gap-2 border-t border-slate-100 px-5 py-4">
        <button
          type="button"
          onClick={onClose}
          disabled={busy}
          className="rounded-md border border-slate-300 px-4 py-2 text-sm hover:bg-slate-50 disabled:opacity-50"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={handleConfirm}
          disabled={busy}
          className="inline-flex items-center gap-2 rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 disabled:opacity-60"
        >
          {busy && <Loader2 className="h-4 w-4 animate-spin" />}
          Delete contact
        </button>
      </div>
    </Modal>
  )
}
