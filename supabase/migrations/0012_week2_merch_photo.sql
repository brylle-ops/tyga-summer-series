-- TYGA Summer Series: add the merchandise photo to the Week 2 discounts.
-- Run once in Supabase → SQL Editor. Safe to run twice.
update rewards
set image_url = 'https://tyga-summer-series.vercel.app/img/rewards/week2-merchandise.webp'
where week = 2 and kind = 'discount' and title ilike '%merchandise%';

select week, title, image_url from rewards where week = 2 order by id;
