-- TYGA Summer Series: remove the empty "Bonus mission - Announced by the team this week" placeholder from Week 4 onward.
-- Skips any that a member has already completed, so nobody loses points. Safe to run twice.
delete from missions m
where m.week >= 4 and m.title = 'Bonus mission'
  and not exists (select 1 from mission_completions c where c.mission_id = m.id);

select week, title, points from missions where title = 'Bonus mission' order by week;
