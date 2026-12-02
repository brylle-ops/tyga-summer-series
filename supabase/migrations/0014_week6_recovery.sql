-- TYGA Summer Series: Week 6 reward = free recovery session (sauna + ice bath) at The Yard, with photo.
-- Run once in Supabase → SQL Editor. Safe to run twice.
update rewards set
  kind = 'partner',
  title = 'Free recovery session: sauna + ice bath',
  partner = 'The Yard Gym',
  description = 'One free recovery session at The Yard: choose the sauna or the ice bath.',
  eligibility = 'Open to all registered members. One session per member.',
  how_to = 'Show this reward at The Yard to book your session.',
  expires_on = '2027-01-26',
  published = true,
  image_url = 'https://tyga-summer-series.vercel.app/img/rewards/week6-recovery.webp'
where week = 6 and kind = 'partner';

select week, title, published, image_url from rewards where week = 6;
