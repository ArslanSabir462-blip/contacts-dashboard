import { useCallback, useEffect, useMemo, useState } from 'react'
import { Plus, Loader2, AlertTriangle, SearchX, Users, RefreshCw, ChevronRight, CheckCircle2 } from 'lucide-react'
import { supabase, isSupabaseConfigured } from '../lib/supabase.js'
import ContactList from '../components/ContactList.jsx'
import ContactForm from '../components/ContactForm.jsx'
import ProfileModal from '../components/ProfileModal.jsx'
import ConfirmDialog from '../components/ConfirmDialog.jsx'

const CONFIG_MESSAGE =
  'Supabase is not configured. Copy .env.example to .env, add your project URL and anon key, then restart "npm run dev".'

export default function Contacts({ searchTerm, onClearSearch }) {
  const [contacts, setContacts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [toast, setToast] = useState('')

  // Which modal is open: only one at a time.
  const [formState, setFormState] = useState({ open: false, contact: null })
  const [profileContact, setProfileContact] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)

  // READ ---------------------------------------------------------------
  const loadContacts = useCallback(async () => {
    if (!isSupabaseConfigured) {
      setError(CONFIG_MESSAGE)
      setLoading(false)
      return
    }
    setLoading(true)
    setError('')
    const { data, error: fetchError } = await supabase
      .from('contacts')
      .select('*')
      .order('created_at', { ascending: false })

    if (fetchError) {
      setError(`Could not load contacts: ${fetchError.message}`)
    } else {
      setContacts(data ?? [])
    }
    setLoading(false)
  }, [])

  useEffect(() => {
    loadContacts()
  }, [loadContacts])

  // Hide the success message after a few seconds.
  useEffect(() => {
    if (!toast) return undefined
    const timer = setTimeout(() => setToast(''), 3500)
    return () => clearTimeout(timer)
  }, [toast])

  // SEARCH -------------------------------------------------------------
  const visibleContacts = useMemo(() => {
    const term = searchTerm.trim().toLowerCase()
    if (!term) return contacts
    return contacts.filter((c) =>
      [c.name, c.email, c.phone, c.location].some((field) =>
        (field ?? '').toLowerCase().includes(term)
      )
    )
  }, [contacts, searchTerm])

  // CREATE / UPDATE ----------------------------------------------------
  const saveContact = async (values) => {
    if (!isSupabaseConfigured) throw new Error(CONFIG_MESSAGE)
    const editing = formState.contact

    if (editing) {
      const { data, error: updateError } = await supabase
        .from('contacts')
        .update(values)
        .eq('id', editing.id)
        .select()
      if (updateError) throw new Error(updateError.message)
      if (!data || data.length === 0) {
        throw new Error('Nothing was updated. Check that the RLS policies from supabase/setup.sql exist.')
      }
    } else {
      const { error: insertError } = await supabase.from('contacts').insert(values)
      if (insertError) throw new Error(insertError.message)
    }

    setFormState({ open: false, contact: null })
    setToast(editing ? 'Contact updated.' : 'Contact added.')
    await loadContacts()
  }

  // DELETE -------------------------------------------------------------
  const deleteContact = async () => {
    const { data, error: deleteError } = await supabase
      .from('contacts')
      .delete()
      .eq('id', deleteTarget.id)
      .select()
    if (deleteError) throw new Error(deleteError.message)
    if (!data || data.length === 0) {
      throw new Error('Nothing was deleted. Check that the RLS policies from supabase/setup.sql exist.')
    }

    setDeleteTarget(null)
    setToast('Contact deleted.')
    await loadContacts()
  }

  const openAdd = () => setFormState({ open: true, contact: null })
  const openEdit = (contact) => {
    setProfileContact(null)
    setFormState({ open: true, contact })
  }
  const closeForm = useCallback(() => setFormState({ open: false, contact: null }), [])
  const closeProfile = useCallback(() => setProfileContact(null), [])
  const closeDelete = useCallback(() => setDeleteTarget(null), [])

  // RENDER -------------------------------------------------------------
  let content
  if (loading) {
    content = (
      <div className="flex flex-col items-center justify-center gap-3 py-24 text-muted" role="status">
        <Loader2 className="h-8 w-8 animate-spin text-brand" />
        <p className="text-sm">Loading contacts...</p>
      </div>
    )
  } else if (error) {
    content = (
      <div className="mx-auto max-w-lg rounded-md bg-white p-8 text-center shadow-card" role="alert">
        <AlertTriangle className="mx-auto h-10 w-10 text-red-500" />
        <p className="mt-3 text-sm text-ink">{error}</p>
        {isSupabaseConfigured && (
          <button
            type="button"
            onClick={loadContacts}
            className="mt-4 inline-flex items-center gap-2 rounded-md border border-brand px-4 py-2 text-sm text-brand hover:bg-brand hover:text-white"
          >
            <RefreshCw className="h-4 w-4" /> Try again
          </button>
        )}
      </div>
    )
  } else if (contacts.length === 0) {
    content = (
      <div className="mx-auto max-w-md rounded-md bg-white p-8 text-center shadow-card">
        <Users className="mx-auto h-10 w-10 text-brand" />
        <h3 className="mt-3 text-lg font-medium">No contacts yet</h3>
        <p className="mt-1 text-sm text-muted">Add your first contact to see it here.</p>
        <button
          type="button"
          onClick={openAdd}
          className="mt-4 inline-flex items-center gap-2 rounded-md bg-brand px-4 py-2 text-sm font-medium text-white hover:bg-brand/90"
        >
          <Plus className="h-4 w-4" /> Add contact
        </button>
      </div>
    )
  } else if (visibleContacts.length === 0) {
    content = (
      <div className="mx-auto max-w-md rounded-md bg-white p-8 text-center shadow-card">
        <SearchX className="mx-auto h-10 w-10 text-muted" />
        <h3 className="mt-3 text-lg font-medium">No matching contacts</h3>
        <p className="mt-1 break-words text-sm text-muted">
          Nothing matches &ldquo;{searchTerm}&rdquo;. Try a different name, email, phone or location.
        </p>
        <button
          type="button"
          onClick={onClearSearch}
          className="mt-4 rounded-md border border-brand px-4 py-2 text-sm text-brand hover:bg-brand hover:text-white"
        >
          Clear search
        </button>
      </div>
    )
  } else {
    content = (
      <ContactList
        contacts={visibleContacts}
        onView={setProfileContact}
        onEdit={openEdit}
        onDelete={setDeleteTarget}
      />
    )
  }

  return (
    <>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold text-ink">Contacts</h1>
          {!loading && !error && contacts.length > 0 && (
            <p className="mt-0.5 text-xs text-muted">
              Showing {visibleContacts.length} of {contacts.length} contacts
            </p>
          )}
        </div>

        <div className="flex items-center gap-4">
          <nav aria-label="Breadcrumb" className="hidden items-center gap-1.5 text-sm text-muted sm:flex">
            <span>Apps</span>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-ink">Contacts</span>
          </nav>
          <button
            type="button"
            onClick={openAdd}
            disabled={!isSupabaseConfigured}
            className="inline-flex items-center gap-2 rounded-md bg-brand px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-brand/90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Plus className="h-4 w-4" /> Add Contact
          </button>
        </div>
      </div>

      {content}

      {formState.open && (
        <ContactForm contact={formState.contact} onSubmit={saveContact} onClose={closeForm} />
      )}
      {profileContact && (
        <ProfileModal contact={profileContact} onClose={closeProfile} onEdit={openEdit} />
      )}
      {deleteTarget && (
        <ConfirmDialog contact={deleteTarget} onConfirm={deleteContact} onClose={closeDelete} />
      )}

      {toast && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-[60] flex items-center gap-2 rounded-md bg-ink px-4 py-3 text-sm text-white shadow-lg"
        >
          <CheckCircle2 className="h-4 w-4 text-green-400" />
          {toast}
        </div>
      )}
    </>
  )
}
