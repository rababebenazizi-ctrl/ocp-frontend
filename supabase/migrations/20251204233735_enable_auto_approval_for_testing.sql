/*
  # Activer l'auto-approbation pour les tests
  
  1. Modifications
    - Mettre le statut par défaut à 'approved' pour faciliter les tests
    - Tous les nouveaux utilisateurs seront automatiquement approuvés
  
  2. Note
    - Ceci est temporaire pour faciliter les tests
    - Pour désactiver, remettre DEFAULT 'pending'
*/

ALTER TABLE profiles 
ALTER COLUMN access_status SET DEFAULT 'approved';

-- Mettre à jour la fonction pour auto-approuver tous les nouveaux utilisateurs
CREATE OR REPLACE FUNCTION auto_approve_first_user()
RETURNS TRIGGER AS $$
BEGIN
  -- Approuver automatiquement tous les utilisateurs pour les tests
  NEW.access_status := 'approved';
  NEW.access_approved_at := now();
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;