/*
  # Suivi Automatique des Performances IA

  1. Modifications
    - Ajouter response_time_ms a la table chat_messages
    - Ajouter les metriques ai_avg_response_time et ai_performance_score

  2. Fonctions Automatiques
    - update_ai_performance() - Calcule automatiquement la moyenne
    - Trigger sur chat_messages qui recalcule apres chaque reponse

  3. Calcul du Score
    - Score base sur le temps de reponse moyen
    - < 1s = 100%, < 2s = 95%, < 3s = 85%, < 5s = 75%, >= 5s = 60%
*/

-- Ajouter la colonne response_time_ms
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'chat_messages' AND column_name = 'response_time_ms'
  ) THEN
    ALTER TABLE chat_messages ADD COLUMN response_time_ms integer;
  END IF;
END $$;

-- Ajouter les metriques de performance IA
INSERT INTO platform_analytics (metric_name, metric_value) VALUES
  ('ai_avg_response_time', 0),
  ('ai_performance_score', 100)
ON CONFLICT (metric_name) DO NOTHING;

-- Fonction pour calculer et mettre a jour les performances IA
CREATE OR REPLACE FUNCTION update_ai_performance()
RETURNS void AS $$
DECLARE
  avg_time numeric;
  perf_score integer;
BEGIN
  SELECT COALESCE(AVG(response_time_ms), 0) INTO avg_time
  FROM chat_messages
  WHERE role = 'assistant' AND response_time_ms IS NOT NULL;
  
  IF avg_time < 1000 THEN
    perf_score := 100;
  ELSIF avg_time < 2000 THEN
    perf_score := 95;
  ELSIF avg_time < 3000 THEN
    perf_score := 85;
  ELSIF avg_time < 5000 THEN
    perf_score := 75;
  ELSE
    perf_score := 60;
  END IF;
  
  UPDATE platform_analytics
  SET metric_value = ROUND(avg_time)::integer, updated_at = now()
  WHERE metric_name = 'ai_avg_response_time';
  
  UPDATE platform_analytics
  SET metric_value = perf_score, updated_at = now()
  WHERE metric_name = 'ai_performance_score';
END;
$$ LANGUAGE plpgsql;

-- Trigger pour recalculer les performances
CREATE OR REPLACE FUNCTION trigger_update_ai_performance()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.role = 'assistant' AND NEW.response_time_ms IS NOT NULL THEN
    PERFORM update_ai_performance();
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS update_ai_performance_on_insert ON chat_messages;
CREATE TRIGGER update_ai_performance_on_insert
  AFTER INSERT ON chat_messages
  FOR EACH ROW
  EXECUTE FUNCTION trigger_update_ai_performance();

SELECT update_ai_performance();