-- TYGA Summer Series: Week 3 (21-27 Dec) draw to win a free six-pack of The Final Bite cookies.
-- Sits next to the 20% off perk. Run once in Supabase -> SQL Editor. Safe to run twice.
insert into rewards (week, kind, title, partner, description, eligibility, how_to, expires_on, winners_count, published, image_url)
select 3, 'draw', 'Win a six-pack of The Final Bite cookies', 'The Final Bite',
  'Go in the draw to win a free six-pack of The Final Bite''s delicious cookies.',
  'Open to all registered members. One entry per member.',
  'Tap Enter draw. The winner is drawn by staff and notified in the app.',
  '2027-01-26', 1, true,
  'https://tyga-summer-series.vercel.app/img/rewards/final-bite-1.webp'
where not exists (select 1 from rewards where week = 3 and kind = 'draw');

select week, kind, title, published from rewards where week = 3 order by id;
