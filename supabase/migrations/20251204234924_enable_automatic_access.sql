/*
  # Activer l'accès automatique pour tous les utilisateurs

  1. Changements
    - Approuver automatiquement tous les nouveaux utilisateurs
    - Approuver tous les utilisateurs existants en attente
    - Supprimer le système d'approbation manuelle

  2. Impact
    - Les utilisateurs peuvent créer un compte et accéder immédiatement à la plateforme
    - Plus besoin d'approbation manuelle par un admin
*/

-- Approuver tous les utilisateurs existants en attente
UPDATE profiles
SET
  access_status = 'approved',
  access_approved_at = now(),
  access_approved_by = id
WHERE access_status = 'pending';

-- Modifier la fonction handle_new_user pour approuver automatiquement
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, access_status, access_requested_at, access_approved_at, access_approved_by)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.email),
    'approved',
    now(),
    now(),
    NEW.id
  );
  RETURN NEW;
END;
$$;
