-- TYGA Summer Series: Week 3 (21-27 Dec) local business perk = The Final Bite, 20% off with code theyard20.
-- Run once in Supabase -> SQL Editor. Safe to run twice.
-- Replaces whatever local business perk is currently in Week 3.

-- Extra photos that play as a slideshow when you hover over the main photo.
alter table rewards add column if not exists extra_images text[] not null default '{}';

update rewards set
  kind = 'partner',
  title = '20% off at The Final Bite',
  partner = 'The Final Bite',
  description = 'Members get 20% off their entire order, with express shipping to your door or local pick up from Bandiana.',
  eligibility = 'Open to all registered members.',
  how_to = 'Enter code theyard20 at checkout, or use this link: https://thefinalbite.com.au/discount/theyard20',
  code = null,
  expires_on = '2027-01-26',
  published = true,
  image_url = 'https://tyga-summer-series.vercel.app/img/rewards/final-bite-1.webp',
  extra_images = array[
    'https://tyga-summer-series.vercel.app/img/rewards/final-bite-2.webp',
    'https://tyga-summer-series.vercel.app/img/rewards/final-bite-3.webp',
    'https://tyga-summer-series.vercel.app/img/rewards/final-bite-4.webp'
  ]
where week = 3 and kind = 'partner';

select week, title, published, image_url, extra_images from rewards where week = 3;
