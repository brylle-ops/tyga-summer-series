-- TYGA Summer Series: Week 4 (28 Dec - 3 Jan) exclusive perk = 15% off AERAH Active Underwear, code AERAHYARD15.
-- Run once in Supabase -> SQL Editor. Safe to run twice. The app hides it by itself from 4 Jan.
insert into rewards (week, kind, title, partner, description, eligibility, how_to, code, expires_on, winners_count, published, image_url)
select 4, 'partner', '15% off AERAH Active Underwear', 'AERAH',
  'The Yard Gym Albury x AERAH. Exclusive to Summer Series members for ONE WEEK ONLY. "By far the BEST active underwear I have ever worn. Luxe feel, premium quality, incredible fit and ridiculously comfortable."',
  'Exclusive to Summer Series members. 28 December to 3 January only.',
  'Enter the discount code at checkout. Offer ends 3 January.',
  'AERAHYARD15', '2027-01-03', 1, true,
  'https://tyga-summer-series.vercel.app/img/rewards/aerah.webp'
where not exists (select 1 from rewards where week = 4 and partner = 'AERAH');

select id, week, kind, title, code, expires_on, published from rewards where week = 4 order by id;
