-- TYGA Summer Series: Week 2 bonus mission = attend Payday (+10 points). Run in Supabase -> SQL Editor. Safe to run twice.
-- Week 2 is Mon 14 - Sun 20 December 2026. Points stay at the existing 10 for bonus missions.
update missions set title = 'Payday bonus',
  detail = 'Attend Payday this week to earn a bonus 10 points.'
where week = 2 and title in ('Bonus mission', 'Payday bonus');
