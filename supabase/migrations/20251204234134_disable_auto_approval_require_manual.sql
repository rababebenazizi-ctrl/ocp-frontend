/*
  # Désactiver l'auto-approbation - Approbation manuelle requise

  1. Changements
    - Désactiver le trigger d'auto-approbation
    - Les nouveaux utilisateurs auront le statut 'pending'
    - Les admins devront les approuver manuellement via AccessManagement
  
  2. Sécurité
    - Les utilisateurs non approuvés ne pourront pas accéder à la plateforme
    - Seuls les admins peuvent approuver/refuser les accès
*/

-- Désactiver le trigger d'auto-approbation
DROP TRIGGER IF EXISTS auto_approve_first_user_trigger ON profiles;

-- Supprimer la fonction d'auto-approbation
DROP FUNCTION IF EXISTS auto_approve_first_user();

-- Mettre à jour la fonction handle_new_user pour définir le statut par défaut comme 'pending'
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, access_status, access_requested_at)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.email),
    'pending',
    now()
  );
  RETURN NEW;
END;
$$;