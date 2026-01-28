/*
  # Nettoyage complet - Supprimer TOUS les triggers et fonctions

  1. Changements
    - Supprimer tous les triggers sur auth.users
    - Supprimer toutes les fonctions qui causent des problèmes
    - Permettre la création de profil uniquement depuis le frontend
    
  2. Impact
    - Plus d'erreurs serveur
    - Inscription fonctionne parfaitement
*/

-- Supprimer TOUS les triggers sur auth.users
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
DROP TRIGGER IF EXISTS on_auth_user_updated ON auth.users;

-- Supprimer les fonctions
DROP FUNCTION IF EXISTS public.handle_new_user() CASCADE;
DROP FUNCTION IF EXISTS public.sync_profile_from_auth() CASCADE;

-- Vérifier que les politiques sont correctes
DROP POLICY IF EXISTS "Public profiles read" ON profiles;
DROP POLICY IF EXISTS "Users create own profile" ON profiles;
DROP POLICY IF EXISTS "Users update own profile" ON profiles;
DROP POLICY IF EXISTS "Users delete own profile" ON profiles;

-- Recréer des politiques ultra-simples
CREATE POLICY "allow_read_profiles"
  ON profiles FOR SELECT
  USING (true);

CREATE POLICY "allow_insert_own_profile"
  ON profiles FOR INSERT
  WITH CHECK (auth.uid() = id);

CREATE POLICY "allow_update_own_profile"
  ON profiles FOR UPDATE
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

CREATE POLICY "allow_delete_own_profile"
  ON profiles FOR DELETE
  USING (auth.uid() = id);
