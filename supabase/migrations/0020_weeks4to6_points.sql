-- TYGA Summer Series: Weeks 4-6 missions and rewards updated per Amy. Run once in Supabase -> SQL Editor. Safe to run twice.
-- Week 5 and 6 rewards become bonus leaderboard points, added to the mission's points (15 + 25 = 40, 15 + 20 = 35).
-- Week 7 is NOT touched here (Bring Your Plus One moves to Week 6, so Week 7's mission still needs a decision).

-- Week 4 (28 Dec - 3 Jan): Hello, 2027! 15 pts + a merchandise draw
update missions set title = 'Hello, 2027!',
  detail = 'Share a photo of how you''re welcoming in the New Year. Tag @theyardgym_albury and use #SummerSeries #MaintainTheStandard.',
  points = 15
where week = 4 and points in (15) and not is_secret;

update rewards set kind = 'draw', title = 'Win Yard Gym merchandise', partner = 'The Yard Gym',
  description = 'Go in the draw to win Yard Gym merchandise.',
  eligibility = 'Open to all registered members. One entry per member.',
  how_to = 'Tap Enter draw. The winner is drawn by staff and notified in the app.',
  code = null, image_url = null, expires_on = '2027-01-26', winners_count = 1, published = true
where week = 4 and kind in ('partner', 'draw');

-- Week 5 (4-10 Jan): Squad Session 15 pts + 25 bonus = 40
update missions set title = 'Squad Session',
  detail = 'Take a photo of four or more Summer Series members together in the gym. 15 pts + a bonus 25 leaderboard points (40 pts in total).',
  points = 40
where week = 5 and points in (15, 40) and not is_secret;

update rewards set kind = 'leaderboard', title = 'Bonus 25 leaderboard points', partner = 'The Yard Gym',
  description = 'Complete Squad Session for 15 points plus a bonus 25 leaderboard points. 40 points available in total.',
  eligibility = 'Open to all registered members.',
  how_to = 'Complete the Squad Session mission. The bonus points are added when the team approves it.',
  code = null, image_url = null, winners_count = 1, published = true
where week = 5 and kind = 'leaderboard';

-- Week 6 (11-17 Jan): Bring Your Plus One 15 pts + 20 bonus = 35
update missions set title = 'Bring Your Plus One',
  detail = 'Bring a friend or family member to a class for a FREE session and let the coaching team know who you''ve brought along. 15 pts + a bonus 20 leaderboard points (35 pts in total).',
  points = 35
where week = 6 and points in (15, 35) and not is_secret;

update rewards set kind = 'leaderboard', title = 'Bonus 20 leaderboard points', partner = 'The Yard Gym',
  description = 'Complete Bring Your Plus One for 15 points plus a bonus 20 leaderboard points. 35 points available in total.',
  eligibility = 'Open to all registered members.',
  how_to = 'Bring a friend or family member to a class and tell the coaching team who. The bonus points are added when the team approves it.',
  code = null, image_url = null, winners_count = 1, published = true
where week = 6 and kind in ('partner', 'leaderboard');

select week, title, points from missions where week between 4 and 7 and not is_secret order by week, id;
select week, kind, title, published from rewards where week between 4 and 6 order by week, id;
