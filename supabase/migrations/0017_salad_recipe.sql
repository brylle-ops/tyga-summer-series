-- TYGA Summer Series: "Summer Salad Recipe" bonus mission. Run in Supabase -> SQL Editor. Safe to run twice.

-- 1) Somewhere to keep each member's recipe.
alter table mission_completions add column if not exists recipe jsonb;

-- 2) Turn ONE week's bonus mission into the salad mission.
--    Week not confirmed yet: change 0 to the week number (2 to 7), then remove the two dashes on each line.
-- update missions set title = 'Summer Salad Recipe', detail = 'Share your favourite summer salad recipe. We''ll collect them all into a recipe book for everyone.'
-- where week = 0 and title = 'Bonus mission';-- Week 1: the bonus mission becomes the salad recipe, opening Friday 11 December 2026 at 12pm (Albury).
update missions set title = 'Summer Salad Recipe',
  detail = 'Share your favourite summer salad recipe. We''ll collect them all into a recipe book for everyone.',
  reveal_at = '2026-12-11T12:00:00+11:00'
where week = 1 and title = 'Bonus mission';
