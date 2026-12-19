# Contacts Dashboard (React + Vite + Tailwind CSS + Supabase)

## 1. Project overview

A single-page admin dashboard that manages contacts. The layout recreates the reference screenshot:
a left sidebar (Contacts highlighted), a top bar with search, and a responsive grid of contact cards.
All data lives in a real **Supabase (PostgreSQL)** table called `contacts`.

Features: create, read, update and delete contacts, live search (name, email, phone, location),
profile modal, delete confirmation, form validation, loading / empty / error states,
duplicate-submit protection, and a collapsible sidebar on mobile.

> The other sidebar items (Chat, Email, ...) are visual only, as allowed by the assignment. Only **Contacts** is a real page.

## 2. Technologies used

React 18, Vite, JavaScript (ES6+), Tailwind CSS 3, Supabase (`@supabase/supabase-js`), Lucide React icons.

## 3. Installation

Requirements: **Node.js 18 or newer** ([nodejs.org](https://nodejs.org)).

```bash
cd contacts-dashboard
npm install
```

## 4. Create the Supabase project

1. Go to <https://supabase.com> and sign in.
2. Click **New project**, choose a name, a database password and a region, then **Create new project**. Wait until it finishes setting up.

## 5. Create the table and policies (SQL setup)

1. In your project, open **SQL Editor** -> **New query**.
2. Open `supabase/setup.sql` from this project, copy everything and paste it into the editor.
3. Click **Run**. It creates the `contacts` table (columns `id`, `name`, `email`, `phone`, `location`, `avatar_url`, `created_at`), turns on Row Level Security, adds demo policies and inserts 8 sample contacts (only while the table is empty).
4. Check **Table Editor** -> `contacts`: you should see the 8 rows.

**Security note:** the policies in `setup.sql` allow anonymous users to read, insert, update and delete every row. That is for a university demo only. A production app must require login (Supabase Auth) and restrict rows per user.

## 6. Configure environment variables

1. In Supabase open **Project Settings** -> **API**.
2. Copy the **Project URL** and the **anon public** key. (Never use the `service_role` key in frontend code.)
3. Create your `.env` file:

```bash
# macOS / Linux / Git Bash
cp .env.example .env
# Windows PowerShell
copy .env.example .env
```

4. Edit `.env`:

```
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-public-key
```

`.env` is listed in `.gitignore`, so your keys are not committed.

## 7. Run the project

```bash
npm run dev
```

Open the address printed in the terminal (usually <http://localhost:5173>). After changing `.env`, stop the server (Ctrl+C) and start it again.

Other commands: `npm run build` (production build), `npm run preview` (serve the build).

## 8. Test the CRUD features

| Feature | How to test | Expected result |
|---|---|---|
| Read | Open the page | Spinner, then 8 contact cards |
| Create | **Add Contact**, fill the form, **Add contact** | Card appears; row appears in Supabase Table Editor |
| Validation | Submit with empty name or invalid email | Red error messages, nothing saved |
| Update | Pencil icon, change a value, **Save changes** | Card updates; row changes in Supabase |
| Delete | Trash icon, then **Delete contact** | Card disappears; row removed in Supabase |
| Search | Type `illinois`, a phone fragment, or an email | List filters instantly; unknown text shows "No matching contacts" |
| Profile | **View Profile** | Modal with full details; close with X, Close, Esc or backdrop |
| Responsive | Narrow the browser | Sidebar hides; hamburger button opens it; grid becomes 1-4 columns |
| Error state | Remove the keys from `.env` and restart | Clear message explaining how to configure Supabase |

## 9. Project structure

```
src/
  lib/supabase.js          Supabase client (reads VITE_ env variables)
  pages/Contacts.jsx       State + all Supabase queries (CRUD, search)
  components/
    Sidebar.jsx            Left navigation, mobile toggle
    Header.jsx             Top bar with search
    ContactList.jsx        Responsive grid
    ContactCard.jsx        One contact card
    ContactForm.jsx        Add / edit form with validation
    ProfileModal.jsx       Profile details
    ConfirmDialog.jsx      Delete confirmation
    Modal.jsx, Avatar.jsx  Shared helpers (modal shell, image with initials fallback)
supabase/setup.sql         Table, RLS policies, sample data
```

## 10. Troubleshooting

- **"Supabase is not configured"** - `.env` is missing or misnamed; restart `npm run dev`.
- **"Could not load contacts: relation ... does not exist"** - run `supabase/setup.sql`.
- **Empty list / "Nothing was updated"** - the RLS policies were not created; run `supabase/setup.sql` again.
- **Broken photo** - the card automatically shows the person's initials.
