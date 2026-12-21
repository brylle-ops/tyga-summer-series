-- TYGA Summer Series: Final Bite 20% off card with a big code and a "Shop now" button.
-- Adds the card if Week 3 doesn't have it yet, otherwise fixes it. Run AFTER the new app version is live. Safe to run twice.
alter table rewards add column if not exists extra_images text[] not null default '{}';
alter table rewards add column if not exists shop_url text check (shop_url is null or shop_url ~ '^https://');

-- 1) Add the card if Week 3 has no Final Bite 20% off card.
insert into rewards (week, kind, title, partner, description, eligibility, how_to, code, shop_url, expires_on, winners_count, published, image_url, extra_images)
select 3, 'partner', '20% off at The Final Bite', 'The Final Bite',
  'Members get 20% off their entire order, with express shipping to your door or local pick up from Bandiana.',
  'Open to all registered members.',
  'Tap Shop now, or enter the code at checkout. Express shipping to your door or local pick up from Bandiana.',
  'theyard20', 'https://thefinalbite.com.au/discount/theyard20', '2027-01-26', 1, true,
  'https://tyga-summer-series.vercel.app/img/rewards/final-bite-1.webp',
  array['https://tyga-summer-series.vercel.app/img/rewards/final-bite-2.webp','https://tyga-summer-series.vercel.app/img/rewards/final-bite-3.webp','https://tyga-summer-series.vercel.app/img/rewards/final-bite-4.webp']
where not exists (select 1 from rewards where week = 3 and partner = 'The Final Bite' and kind in ('partner', 'discount'));

-- 2) If it was already there, make sure it has the code and button.
update rewards set
  kind = 'partner', published = true, code = 'theyard20',
  shop_url = 'https://thefinalbite.com.au/discount/theyard20',
  how_to = 'Tap Shop now, or enter the code at checkout. Express shipping to your door or local pick up from Bandiana.'
where week = 3 and partner = 'The Final Bite' and kind in ('partner', 'discount');

select id, week, kind, title, code, shop_url, published from rewards where week = 3 order by id;
