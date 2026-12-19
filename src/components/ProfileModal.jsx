import { MapPin, Mail, Phone, CalendarDays } from 'lucide-react'
import Modal from './Modal.jsx'
import Avatar from './Avatar.jsx'

function Row({ icon: Icon, label, value, color }) {
  return (
    <div className="flex items-start gap-3 rounded-md bg-page px-4 py-3">
      <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${color}`} />
      <div className="min-w-0">
        <p className="text-xs text-muted">{label}</p>
        <p className="break-words text-sm font-medium text-ink">{value}</p>
      </div>
    </div>
  )
}

export default function ProfileModal({ contact, onClose, onEdit }) {
  const added = contact.created_at
    ? new Date(contact.created_at).toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : '—'

  return (
    <Modal title="Contact profile" onClose={onClose} maxWidth="max-w-md">
      <div className="flex flex-col items-center px-5 pb-2 pt-6">
        <Avatar src={contact.avatar_url} name={contact.name} className="h-32 w-32 text-4xl" />
        <h3 className="mt-4 text-center text-xl font-semibold text-ink">{contact.name}</h3>
      </div>

      <div className="space-y-2 px-5 py-4">
        <Row icon={MapPin} label="Location" value={contact.location} color="text-red-500" />
        <Row icon={Mail} label="Email" value={contact.email} color="text-brand" />
        <Row icon={Phone} label="Phone" value={contact.phone} color="text-green-500" />
        <Row icon={CalendarDays} label="Added on" value={added} color="text-amber-500" />
      </div>

      <div className="flex justify-end gap-2 border-t border-slate-100 px-5 py-4">
        <button
          type="button"
          onClick={() => onEdit(contact)}
          className="rounded-md border border-brand px-4 py-2 text-sm text-brand hover:bg-brand hover:text-white"
        >
          Edit
        </button>
        <button
          type="button"
          onClick={onClose}
          className="rounded-md bg-brand px-4 py-2 text-sm font-medium text-white hover:bg-brand/90"
        >
          Close
        </button>
      </div>
    </Modal>
  )
}
