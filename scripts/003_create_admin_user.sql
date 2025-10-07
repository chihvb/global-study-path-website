-- Create an admin user entry
-- First, you need to sign up through the regular signup flow at /auth/sign-up
-- Use this email: etm.chihab@gmail.com
-- Password: (choose a secure password)

-- After signing up, this script will grant admin access to that email

-- Fixed to include the user ID from auth.users
INSERT INTO public.admin_users (id, email, role)
SELECT 
  id,
  email,
  'super_admin'
FROM auth.users 
WHERE email = 'etm.chihab@gmail.com'
ON CONFLICT (id) DO UPDATE 
SET role = 'super_admin';

-- Verify admin was created
SELECT 
  au.id,
  au.email, 
  au.role, 
  au.created_at,
  CASE 
    WHEN au.email IS NOT NULL THEN 'Admin access granted ✓'
    ELSE 'User must sign up first at /auth/sign-up'
  END as status
FROM public.admin_users au
WHERE au.email = 'etm.chihab@gmail.com';
