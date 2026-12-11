-- Performance tracking population helpers
-- Run after daily card settlement

-- Example insert for a settled slip
-- INSERT INTO slips (date, type, sport, legs, odds, confidence, reasoning, risks, is_shared, result)
-- VALUES (...);

-- Daily performance rollup
CREATE OR REPLACE FUNCTION update_daily_performance(target_date DATE) RETURNS void AS $$
BEGIN
  INSERT INTO performance (date, total_slips, wins, losses, pushes, roi)
  SELECT
    target_date,
    COUNT(*) AS total_slips,
    COUNT(*) FILTER (WHERE result = 'win') AS wins,
    COUNT(*) FILTER (WHERE result = 'loss') AS losses,
    COUNT(*) FILTER (WHERE result = 'push') AS pushes,
    CASE
      WHEN SUM(CASE WHEN result = 'win' THEN 1 WHEN result = 'loss' THEN -1 ELSE 0 END) = 0 THEN 0
      ELSE ROUND(
        (SUM(CASE WHEN result = 'win' THEN 1.0 ELSE 0 END) / NULLIF(COUNT(*) FILTER (WHERE result IN ('win','loss')), 0) - 0.5) * 2,
        4
      )
    END AS roi
  FROM slips
  WHERE date = target_date AND result IS NOT NULL
  ON CONFLICT (date) DO UPDATE SET
    total_slips = EXCLUDED.total_slips,
    wins = EXCLUDED.wins,
    losses = EXCLUDED.losses,
    pushes = EXCLUDED.pushes,
    roi = EXCLUDED.roi;
END;
$$ LANGUAGE plpgsql;

-- Call after grading: SELECT update_daily_performance('2026-12-11');
