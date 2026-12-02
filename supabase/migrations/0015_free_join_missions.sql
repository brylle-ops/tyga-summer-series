-- TYGA Summer Series: the singlet is off while the series is free to join.
-- Two weekly missions asked members to collect / wear the singlet, so they get neutral replacements.
-- Reword these in /admin/missions any time. Safe to run twice. Existing completions and points are kept.
--
-- TO PUT THE SINGLET BACK: see RESTORE-SINGLET.md (the original wording is below, commented out).
--   update missions set title='Collect your singlet', detail='Pick it up at The Yard' where title='Invite a friend to the Series';
--   update missions set title='Wear your singlet to training', detail='Show it off' where title='Plan your Week 3 sessions';
update missions set title = 'Invite a friend to the Series', detail = 'It''s free to join. Share the app'
where week = 1 and title = 'Collect your singlet';

update missions set title = 'Plan your Week 3 sessions', detail = 'Book your 3 sessions ahead of time'
where week = 2 and title = 'Wear your singlet to training';

select week, title, detail, points from missions where week in (1, 2) order by week, id;
