/*
  # Désactiver l'approbation automatique des utilisateurs

  1. Modifications
    - Remettre le statut par défaut à 'pending' pour les nouveaux utilisateurs
    - Modifier la fonction auto_approve_first_user() pour ne plus approuver automatiquement
    - Seul le premier utilisateur (s'il n'y a aucun profil) est approuvé automatiquement et devient admin
    - Tous les autres utilisateurs doivent attendre l'approbation d'un admin

  2. Impact
    - Les nouveaux utilisateurs verront la page "En attente d'approbation"
    - Les admins doivent approuver manuellement chaque nouvel utilisateur
    - Le système de realtime met à jour automatiquement le statut de l'utilisateur
    - Une fois approuvé, l'utilisateur peut accéder immédiatement à la plateforme
*/

-- Remettre le statut par défaut à 'pending' pour les futurs utilisateurs
ALTER TABLE profiles 
ALTER COLUMN access_status SET DEFAULT 'pending';

-- Mettre à jour la fonction pour ne plus auto-approuver tous les utilisateurs
CREATE OR REPLACE FUNCTION auto_approve_first_user()
RETURNS TRIGGER AS $$
DECLARE
  user_count INTEGER;
BEGIN
  -- Compter le nombre d'utilisateurs existants
  SELECT COUNT(*) INTO user_count FROM profiles;
  
  -- Seul le premier utilisateur devient admin et est approuvé automatiquement
  IF user_count = 0 THEN
    NEW.access_status := 'approved';
    NEW.is_admin := true;
    NEW.access_approved_at := now();
  ELSE
    -- Tous les autres utilisateurs doivent attendre l'approbation
    NEW.access_status := 'pending';
    NEW.is_admin := false;
    NEW.access_approved_at := NULL;
  END IF;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;