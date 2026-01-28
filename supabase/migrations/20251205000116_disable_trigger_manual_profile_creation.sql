/*
  # Désactiver le trigger automatique et permettre la création manuelle

  1. Changements
    - Désactiver le trigger automatique qui cause des erreurs
    - Permettre la création de profils depuis le frontend
    
  2. Impact
    - Les profils seront créés manuellement après l'inscription
    - Plus d'erreurs serveur
*/

-- Désactiver le trigger automatique
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;

-- S'assurer que les politiques permettent la création
DROP POLICY IF EXISTS "Anyone can view profiles" ON profiles;
DROP POLICY IF EXISTS "Allow signup profile creation" ON profiles;
DROP POLICY IF EXISTS "Users can update own profile" ON profiles;

-- Recréer les politiques simples
CREATE POLICY "Public profiles read"
  ON profiles FOR SELECT
  USING (true);

CREATE POLICY "Users create own profile"
  ON profiles FOR INSERT
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users update own profile"
  ON profiles FOR UPDATE
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);
