import { useState } from 'react'
import { Loader2 } from 'lucide-react'
import Modal from './Modal.jsx'

const EMPTY = { name: '', email: '', phone: '', location: '', avatar_url: '' }

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PHONE_PATTERN = /^[+()\d\s.-]{6,}$/

function validate(values) {
  const errors = {}
  if (values.name.trim().length < 2) errors.name = 'Enter the full name (at least 2 characters).'
  if (!EMAIL_PATTERN.test(values.email.trim())) errors.email = 'Enter a valid email address.'
  if (!PHONE_PATTERN.test(values.phone.trim())) errors.phone = 'Enter a valid phone number.'
  if (!values.location.trim()) errors.location = 'Enter a location.'
  if (values.avatar_url.trim()) {
    try {
      const url = new URL(values.avatar_url.trim())
      if (!['http:', 'https:'].includes(url.protocol)) throw new Error('bad protocol')
    } catch {
      errors.avatar_url = 'Enter a full image link starting with http:// or https://.'
    }
  }
  return errors
}

function Field({ label, id, error, required, ...inputProps }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-medium text-ink">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <input
        id={id}
        aria-invalid={Boolean(error)}
        className={`w-full rounded-md border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand/30 ${
          error ? 'border-red-400' : 'border-slate-300 focus:border-brand'
        }`}
        {...inputProps}
      />
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  )
}

// `contact` is null when adding and an existing contact when editing.
// `onSubmit` must return a promise and throw when saving fails.
export default function ContactForm({ contact, onSubmit, onClose }) {
  const isEditing = Boolean(contact)
  const [values, setValues] = useState(
    contact
      ? {
          name: contact.name ?? '',
          email: contact.email ?? '',
          phone: contact.phone ?? '',
          location: contact.location ?? '',
          avatar_url: contact.avatar_url ?? '',
        }
      : EMPTY
  )
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setValues((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (submitting) return // blocks duplicate submissions

    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length > 0) return

    setSubmitting(true)
    setSubmitError('')
    try {
      await onSubmit({
        name: values.name.trim(),
        email: values.email.trim(),
        phone: values.phone.trim(),
        location: values.location.trim(),
        avatar_url: values.avatar_url.trim() || null,
      })
    } catch (err) {
      setSubmitError(err.message || 'Something went wrong. Please try again.')
      setSubmitting(false)
    }
  }

  return (
    <Modal title={isEditing ? 'Edit contact' : 'Add contact'} onClose={onClose}>
      <form onSubmit={handleSubmit} noValidate>
        <div className="space-y-4 px-5 py-5">
          <Field label="Full name" id="name" name="name" value={values.name} onChange={handleChange} error={errors.name} required placeholder="Anna M. Hines" autoFocus />
          <Field label="Email" id="email" name="email" type="email" value={values.email} onChange={handleChange} error={errors.email} required placeholder="anna@example.com" />
          <Field label="Phone" id="phone" name="phone" type="tel" value={values.phone} onChange={handleChange} error={errors.phone} required placeholder="(+1)-555-1564-261" />
          <Field label="Location" id="location" name="location" value={values.location} onChange={handleChange} error={errors.location} required placeholder="City/State" />
          <Field label="Avatar URL (optional)" id="avatar_url" name="avatar_url" value={values.avatar_url} onChange={handleChange} error={errors.avatar_url} placeholder="https://..." />

          {submitError && (
            <p role="alert" className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">
              {submitError}
            </p>
          )}
        </div>

        <div className="flex justify-end gap-2 border-t border-slate-100 px-5 py-4">
          <button
            type="button"
            onClick={onClose}
            disabled={submitting}
            className="rounded-md border border-slate-300 px-4 py-2 text-sm text-ink hover:bg-slate-50 disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center gap-2 rounded-md bg-brand px-4 py-2 text-sm font-medium text-white hover:bg-brand/90 disabled:opacity-60"
          >
            {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
            {isEditing ? 'Save changes' : 'Add contact'}
          </button>
        </div>
      </form>
    </Modal>
  )
}
