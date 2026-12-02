-- TYGA Summer Series: Week 3 reward = 10% off storewide at Australian Sports Nutrition (ASN), with photo.
-- Run once in Supabase → SQL Editor. Safe to run twice.
update rewards set
  kind = 'partner',
  title = '10% off storewide at ASN',
  partner = 'Australian Sports Nutrition (ASN)',
  description = '10% off storewide at Australian Sports Nutrition: training, supplements, merch and recovery. Our way of saying thank you.',
  eligibility = 'Open to all registered members. Cannot be combined with other offers unless approved.',
  how_to = 'Show this reward at the ASN store when you buy.',
  expires_on = '2027-01-26',
  published = true,
  image_url = 'https://tyga-summer-series.vercel.app/img/rewards/week3-asn.webp'
where week = 3 and kind = 'partner';

select week, title, published, image_url from rewards where week = 3;
