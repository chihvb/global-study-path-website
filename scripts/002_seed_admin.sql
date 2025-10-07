-- Insert a default admin user (you'll need to create this user in Supabase Auth first)
-- This is just a placeholder - replace with actual admin email after creating the auth user
-- INSERT INTO public.admin_users (id, email, role)
-- VALUES ('your-admin-user-id-here', 'admin@globalstudypath.com', 'super_admin')
-- ON CONFLICT (email) DO NOTHING;

-- For now, this script is a placeholder
-- After creating an admin user via Supabase Auth, run a script to add them to admin_users table
SELECT 'Admin seed script ready - add admin users after auth creation' AS message;
