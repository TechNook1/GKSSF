# GKS Student Portal

Student records and progress tracking for the God's Kingdom Society Student Fellowship.

## Features
- Student registration and editing by zone and branch
- WAEC, JAMB and Post-UTME tracking, university and course choices, parent details
- Dashboard with totals and progress bars
- Role-based access for super admin, national, zonal and branch staff
- Forced password change at first sign-in

## Tech
Next.js, Supabase (database and auth), Vercel

## Run locally
1. Copy `.env.example` to `.env.local` and add your Supabase URL and publishable (anon) key.
2. Run `npm install && npm run dev`.

## New Supabase project
The live database is already set up. For a new one:
1. Run the scripts in `supabase/` in number order.
2. Turn off public sign-ups in the Authentication settings.
3. Add your user under Authentication → Users.
4. Make that user super admin:
   ```sql
   update profiles set role = 'super_admin', must_change_password = false
   where email = 'you@example.com';
   ```

## Security
Never commit `.env` files, secret keys or student data.
