# Circle — Vercel edition

A Next.js file-sharing library designed for Vercel, with Supabase database + private object storage.

## What it does

- Public visitors can browse, search and download published files without creating accounts.
- Only the administrator can sign in and upload, hide/publish or delete files.
- Files are stored in a private Supabase Storage bucket. Downloads use short-lived signed URLs.
- Supabase service-role credentials are used server-side only.

## One-time setup

### 1. Create Supabase project
Create a project at https://supabase.com. Open **SQL Editor**, paste all of `supabase/schema.sql`, and run it.

Then open **Project Settings → API** and copy:
- Project URL
- `service_role` key (keep this secret)

### 2. Deploy to Vercel
Upload this project to a new GitHub repository, then import that repository at https://vercel.com/new.

In Vercel → Project → Settings → Environment Variables, add:

- `NEXT_PUBLIC_SUPABASE_URL` = your Supabase project URL
- `SUPABASE_SERVICE_ROLE_KEY` = your Supabase `service_role` key
- `ADMIN_SESSION_SECRET` = a random secret of at least 32 characters
- `ADMIN_USERNAME` = the admin username you choose
- `ADMIN_PASSWORD` = a strong, unique admin password

Redeploy after adding the variables. The public site will be available at the Vercel URL.

### 3. Local development
Use Node.js 20 or newer:

```bash
npm install
cp .env.example .env.local
# Fill in the Supabase and admin values
npm run dev
```

Open http://localhost:3000.

## Upload size note

The included simple upload API accepts files up to 4 MB per upload to stay within Vercel Function request-body limits. Larger files require a direct-to-Supabase or resumable upload flow. Supabase plan storage and bandwidth quotas also apply.

## Security notes

- Never expose `SUPABASE_SERVICE_ROLE_KEY` in browser code or a `NEXT_PUBLIC_` variable.
- Keep the storage bucket private. The SQL creates it as private.
- Only published metadata is shown to visitors; file downloads are authorized by the server and use expiring signed URLs.
- Use HTTPS (Vercel provides it).
- Use a strong admin password and session secret. Rotate them if exposed.
- Public visitors can download anything you publish. Do not upload sensitive or unauthorized files.

## Important deployment status

This is a deployable source project, not an already deployed website. Deployment requires you to create/connect your own Supabase and Vercel accounts and supply the private environment variables. I cannot sign into or create accounts on your behalf from this chat.
