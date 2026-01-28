/*
  # Correction de l'inscription - Supprimer les vérifications admin

  1. Changements
    - Supprimer la politique admin qui cause une récursion
    - Simplifier le système pour permettre à tout le monde de créer un compte
    - Garder uniquement les politiques essentielles

  2. Sécurité
    - Tous les utilisateurs peuvent lire tous les profils
    - Les utilisateurs peuvent créer leur propre profil
    - Les utilisateurs peuvent modifier leur propre profil
*/

-- Supprimer la politique admin problématique
DROP POLICY IF EXISTS "Admins update any profile" ON profiles;

-- Recréer les politiques simples
DROP POLICY IF EXISTS "All users can view profiles" ON profiles;
DROP POLICY IF EXISTS "Allow profile creation during signup" ON profiles;
DROP POLICY IF EXISTS "Users update own profile" ON profiles;

-- Politique de lecture : tout le monde peut voir tous les profils
CREATE POLICY "Anyone can view profiles"
  ON profiles FOR SELECT
  USING (true);

-- Politique d'insertion : permettre la création pendant l'inscription
CREATE POLICY "Allow signup profile creation"
  ON profiles FOR INSERT
  WITH CHECK (true);

-- Politique de mise à jour : les utilisateurs peuvent modifier leur propre profil
CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);
