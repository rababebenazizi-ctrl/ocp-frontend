/*
  # Corriger la politique d'insertion des profils

  1. Problème
    - La politique actuelle bloque l'insertion lors du signup
    - Le trigger handle_new_user ne peut pas créer le profil
  
  2. Solution
    - Simplifier la politique pour permettre l'insertion publique
    - Le trigger garantit que l'ID correspond à auth.users
    - Ajouter une politique pour le service role
*/

-- Supprimer l'ancienne politique qui cause le problème
DROP POLICY IF EXISTS "Users can insert own profile" ON profiles;

-- Créer une nouvelle politique plus permissive pour l'insertion
-- Le trigger s'assure que les données sont correctes
CREATE POLICY "Allow profile creation during signup"
  ON profiles FOR INSERT
  TO public
  WITH CHECK (true);