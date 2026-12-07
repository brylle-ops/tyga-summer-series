-- TYGA Summer Series: remove the remaining singlet missions (matched by wording, any week).
-- Run once in Supabase -> SQL Editor. Safe to run twice. Completions and points are kept.
-- TO PUT THEM BACK: see RESTORE-SINGLET.md and 0005_mission_copy.sql.
update missions
set title = 'Invite a friend to the Series', detail = 'It''s free to join. Share the app'
where title ilike '%collect%singlet%';

update missions
set title = 'Training Snap', detail = 'Take a photo at a class, tag @theyardgym_albury and use #SummerSeries.'
where title ilike '%wear%singlet%';

-- Anything still mentioning the singlet (should return no rows).
select 'mission' as source, week, title from missions where title ilike '%singlet%' or detail ilike '%singlet%'
union all
select 'reward', week, title from rewards where concat_ws(' ', title, partner, description, eligibility, how_to) ilike '%singlet%';
