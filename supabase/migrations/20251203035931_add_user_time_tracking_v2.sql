/*
  # Systeme de Suivi du Temps Utilisateur

  1. Nouvelle Table
    - user_sessions - Enregistre chaque session (connexion/deconnexion)

  2. Metriques dans platform_analytics
    - current_session_time - Temps de session actuelle en secondes
    - total_platform_time - Temps total cumule en secondes
    - avg_session_time - Temps moyen par visite en secondes
    - total_sessions - Nombre total de sessions

  3. Fonctions Automatiques
    - calculate_user_time_metrics() - Recalcule toutes les metriques
    - Trigger sur user_sessions qui met a jour les metriques
*/

-- Creer la table user_sessions
CREATE TABLE IF NOT EXISTS user_sessions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  session_start timestamptz DEFAULT now() NOT NULL,
  session_end timestamptz,
  duration_seconds integer,
  created_at timestamptz DEFAULT now()
);

-- Index pour ameliorer les performances
CREATE INDEX IF NOT EXISTS idx_user_sessions_user_id ON user_sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_user_sessions_session_start ON user_sessions(session_start DESC);

-- Activer RLS
ALTER TABLE user_sessions ENABLE ROW LEVEL SECURITY;

-- Politique: Les utilisateurs voient leurs propres sessions
CREATE POLICY "Users can view own sessions"
  ON user_sessions FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

-- Politique: Les utilisateurs peuvent inserer leurs propres sessions
CREATE POLICY "Users can insert own sessions"
  ON user_sessions FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Politique: Les utilisateurs peuvent mettre a jour leurs propres sessions
CREATE POLICY "Users can update own sessions"
  ON user_sessions FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Ajouter les metriques de temps utilisateur
INSERT INTO platform_analytics (metric_name, metric_value) VALUES
  ('current_session_time', 0),
  ('total_platform_time', 0),
  ('avg_session_time', 0),
  ('total_sessions', 0)
ON CONFLICT (metric_name) DO NOTHING;

-- Fonction pour calculer la duree d'une session
CREATE OR REPLACE FUNCTION calculate_session_duration()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.session_end IS NOT NULL AND NEW.session_start IS NOT NULL THEN
    NEW.duration_seconds := EXTRACT(EPOCH FROM (NEW.session_end - NEW.session_start))::integer;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger pour calculer automatiquement la duree
DROP TRIGGER IF EXISTS calculate_session_duration_trigger ON user_sessions;
CREATE TRIGGER calculate_session_duration_trigger
  BEFORE INSERT OR UPDATE ON user_sessions
  FOR EACH ROW
  EXECUTE FUNCTION calculate_session_duration();

-- Fonction pour recalculer les metriques de temps utilisateur
CREATE OR REPLACE FUNCTION calculate_user_time_metrics()
RETURNS void AS $$
DECLARE
  total_time bigint;
  avg_time numeric;
  session_count integer;
  current_session_duration integer;
BEGIN
  -- Calculer le temps total cumule
  SELECT COALESCE(SUM(duration_seconds), 0) INTO total_time
  FROM user_sessions
  WHERE duration_seconds IS NOT NULL;
  
  -- Calculer le nombre total de sessions
  SELECT COUNT(*) INTO session_count
  FROM user_sessions;
  
  -- Calculer le temps moyen par session
  SELECT COALESCE(AVG(duration_seconds), 0) INTO avg_time
  FROM user_sessions
  WHERE duration_seconds IS NOT NULL;
  
  -- Calculer le temps de la session actuelle
  SELECT COALESCE(
    EXTRACT(EPOCH FROM (now() - session_start))::integer,
    0
  ) INTO current_session_duration
  FROM user_sessions
  WHERE session_end IS NULL
  ORDER BY session_start DESC
  LIMIT 1;
  
  -- S'assurer que current_session_duration n'est jamais NULL
  IF current_session_duration IS NULL THEN
    current_session_duration := 0;
  END IF;
  
  -- Mettre a jour les metriques
  UPDATE platform_analytics
  SET metric_value = total_time::integer, updated_at = now()
  WHERE metric_name = 'total_platform_time';
  
  UPDATE platform_analytics
  SET metric_value = ROUND(avg_time)::integer, updated_at = now()
  WHERE metric_name = 'avg_session_time';
  
  UPDATE platform_analytics
  SET metric_value = session_count, updated_at = now()
  WHERE metric_name = 'total_sessions';
  
  UPDATE platform_analytics
  SET metric_value = current_session_duration, updated_at = now()
  WHERE metric_name = 'current_session_time';
END;
$$ LANGUAGE plpgsql;

-- Trigger pour recalculer apres insert/update de session
CREATE OR REPLACE FUNCTION trigger_calculate_user_time_metrics()
RETURNS TRIGGER AS $$
BEGIN
  PERFORM calculate_user_time_metrics();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS update_user_time_metrics_trigger ON user_sessions;
CREATE TRIGGER update_user_time_metrics_trigger
  AFTER INSERT OR UPDATE ON user_sessions
  FOR EACH ROW
  EXECUTE FUNCTION trigger_calculate_user_time_metrics();

-- Initialiser les metriques
SELECT calculate_user_time_metrics();