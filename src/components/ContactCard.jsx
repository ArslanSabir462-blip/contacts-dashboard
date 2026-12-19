import { MapPin, Phone, Mail, Pencil, Trash2 } from 'lucide-react'
import Avatar from './Avatar.jsx'

export default function ContactCard({ contact, onView, onEdit, onDelete }) {
  return (
    <article className="flex h-full flex-col items-center rounded-md bg-white p-6 text-center shadow-card transition duration-200 hover:-translate-y-0.5 hover:shadow-card-hover">
      <Avatar src={contact.avatar_url} name={contact.name} />

      <h3 className="mt-4 w-full truncate text-lg font-medium text-ink" title={contact.name}>
        {contact.name}
      </h3>

      <ul className="mt-3 w-full space-y-1.5 text-sm text-muted">
        <li className="flex items-center justify-center gap-2">
          <MapPin className="h-4 w-4 shrink-0 text-red-500" />
          <span className="truncate" title={contact.location}>{contact.location}</span>
        </li>
        <li className="flex items-center justify-center gap-2">
          <Mail className="h-4 w-4 shrink-0 text-brand" />
          <span className="truncate" title={contact.email}>{contact.email}</span>
        </li>
        <li className="flex items-center justify-center gap-2">
          <Phone className="h-4 w-4 shrink-0 text-green-500" />
          <span className="truncate" title={contact.phone}>{contact.phone}</span>
        </li>
      </ul>

      <div className="mt-auto flex items-center gap-2 pt-5">
        <button
          type="button"
          onClick={() => onView(contact)}
          className="rounded border border-brand px-3 py-1.5 text-sm text-brand transition-colors hover:bg-brand hover:text-white"
        >
          View Profile
        </button>
        <button
          type="button"
          onClick={() => onEdit(contact)}
          className="rounded border border-slate-200 p-2 text-muted transition-colors hover:border-brand hover:text-brand"
          aria-label={`Edit ${contact.name}`}
          title="Edit"
        >
          <Pencil className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => onDelete(contact)}
          className="rounded border border-slate-200 p-2 text-muted transition-colors hover:border-red-500 hover:bg-red-50 hover:text-red-600"
          aria-label={`Delete ${contact.name}`}
          title="Delete"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
    </article>
  )
}
