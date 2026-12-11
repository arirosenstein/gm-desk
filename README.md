# GM Desk

A front-office dashboard for following Major League Baseball like a general manager. It is one web page, `index.html`, that pulls live data from MLB's public Stats API (statsapi.mlb.com) every time you open it.

## What's in it

- **GM terminal** (the page that opens first): your club's day at a glance, refreshed every 2 minutes (every 30 seconds while your game is live). Today's or next game, upcoming deadlines, an injury report (injury, side, expected return and latest note from ESPN's free public injury feed, plus MLB's injured list and IL moves), roster alerts (arbitration cases, walk-year players, option decisions, players reaching arbitration next winter, 40-man count), your club's moves and the week's league moves, club and league news (ESPN), the current labor status, and a notes box saved in your browser. Clubs' private medical reports and minor-league options remaining aren't in any free data
- **Calendar**: the front office year, from the World Series through the next one: free agency, option and qualifying offer deadlines, Rule 5, non-tenders, arbitration, the labor deal and lockout, spring training, Opening Day, the draft, All-Star Week, the trade deadline, the postseason and your own club's key games. Each date has its status (done, scheduled, cancelled, on hold, expected) and a link to its source; season dates are also checked live against MLB's own calendar. Your club's arbitration cases and walk-year players are pinned to the dates they matter. "Add to my calendar" downloads an .ics file for Apple, Google or Outlook calendars
- **Scores**: today's games with linescores
- **Standings**: every division
- **Roster**: the 40-man roster for any team
- **Staff**: who runs each club. Owner, head of baseball ops, GM and manager up top (manager's record with the club, playing career), the front office grouped by area (scouting, player development, analytics, health), every major-league coach with how long they've been with the club and their background, medical staff, and the manager and coaches at each farm affiliate. Coaches are live from MLB; front offices come from `staff.js`. A "Compare all 30 clubs" view lists every club's leaders and flags new managers
- **Payroll**: every club's payroll from real contracts (Spotrac), grouped by position, compared with MLB, league and division averages, with cost per WAR, the luxury tax line and a 30-club table. a chart of money committed each year until the last contract ends (with option years shown separately), and a year-by-year table. Nothing needs typing in, but you can override any salary or end year for a what-if
- **Farm system**: four views. *Standings & playoffs*: every affiliate's record, division finish, first-half and second-half records, run differential and how it did in the playoffs (rounds won and lost, titles), plus the system's combined record and its rank among the 30 clubs. *Top prospects*: the club's top 30 prospects with an estimated 20-80 grade, the role it points to, strengths and concerns tool by tool, and their stat line, with a link to MLB Pipeline's real Top 30 on MLB.com (Pipeline's rankings aren't in the free data feed). *Compare all 30 farm systems*: an estimated farm score, prospects graded 55+, top prospect, how young each system is for its levels, and each club's combined minor league record, playoff teams and titles. *Rosters by level*: every affiliate's roster and stats. Records and playoff results are MLB's official ones; prospect grades and the farm score are estimates from stats, age and level
- **Draft Room**: every way a club adds young players. The amateur draft (every pick since 2010 from MLB, filterable by high school, 4-year college or junior college, with slot value, signing bonus and MLB's scouting write-up), an estimated next-year draft order with lottery odds, the Rule 5 Draft (how it works, this winter's status, who was taken each December and whether they were sent back, and an estimate of which of your minor leaguers are eligible), and international signings (2026 bonus pools and your club's signings). A "2027 draft (coming up)" section shows who can be picked, an estimate of your club's first pick, the players near the top of early public boards (switching to MLB Pipeline's own rankings automatically once MLB publishes them), and a paste box to bring in any full ranking you're reading, with "Available at your pick?" beside each name. Draft order, lottery odds and Rule 5 eligibility are estimates and labelled as such
- **Advanced stats**: sortable tables with percentile shading (WAR, wRC+, FIP, expected stats)
- **Trade finder**: a plain-English player search (type something like "LF who hits above .250 with 20+ HRs and is under 28" and get matching trade targets and unsigned free agents, with a "How I read it" line so you can check it understood you; it runs in your browser, needs no account or key, and costs nothing). It also spots each team's needs, builds offers from its farm system, and shows each offer's payroll impact (with a preview on the Payroll tab)
- **Player finder** and **strengths**: every player card lists what he does best ("Hits lefties", "Great fielder", "Power vs righties", "Ground-ball pitcher" and about 25 more), each with the real stat behind it. A tag means top 15% of MLB (★ = top 5%), from the last three seasons blended with small samples evened out; upper minors (AAA, AA) are graded within their level. The Player finder tab searches everyone by strength, role, position, handedness, club and salary (e.g. "bench bat who hits lefties") and can build a trade offer
- **Free agency**: the best players on the market this offseason (MLB's real free agent list, with who has signed and where) and the three offseasons after that (from the real contracts in `contracts.js`, MLB's signing notes, or service-time estimates). Ranked by projected WAR, with estimated price and years, a tag when a player fills one of your club's weakest spots, and an "Add to my payroll" preview
- **Injuries**: every injured list stint since 2024 for your club's 40-man roster or this offseason's free agents (dates, injury, days missed, from MLB's official transactions), who is on the IL now, the latest IL moves around MLB, and a simple estimate of each player's chance of going on the IL next season (from role, age, recent IL stints, repeat injuries and pitcher workload; checked against what actually happened in 2026). It is an estimate, not a medical prediction. The same chance shows in the Trade finder, Free agency and every player card
- **Scouting**: search any player, see estimated 20-80 grades, and keep personal notes
- **Transactions**: the latest league moves
- **Economics**: ticket, beer, hot dog, parking and jersey prices with what-if sliders, the most profitable ticket price, a revenue and cost breakdown (revenue sharing and luxury tax included), and a league comparison
- **Tickets**: a simplified map of each club's ballpark with sections grouped by level (behind home plate, field level, club, upper deck, bleachers and park features like Fenway's Monster seats). Click a section and change its price to see estimated fans, ticket money and the best price for that section. Prices are saved in your browser, and the average can be sent to the Economics tab
- **Finances**: each club's estimated income statement, balance sheet, cash flow, debt, payroll commitments and franchise value, built on Forbes' 2026 valuations and the Economics and Payroll tabs' numbers

Salaries and contracts are real: `contracts.js` holds every 40-man player's contract from Spotrac (salary and luxury-tax figure for each season, length, total value, options, opt-outs and free agency year), matched to MLB player ids, with a "data as of" date. It feeds the Payroll, Trade Finder, Finances and Economics tabs and a Contract box on every player card. Pre-arb players are at about the league minimum and future arbitration salaries are projections. Players without a contract on file fall back to an estimate. Injury chances, scouting grades, Tickets section prices and demand, and the other Economics and Finances money figures are estimates Ballpark maps are rough sketches, not official seating charts (Economics attendance and seat counts are real). Any salary you type in is saved in your own browser.

## How to open it

1. Download `index.html` (or clone this repository).
2. Double-click it. It opens in your web browser.
3. You need an internet connection, because the data loads live from MLB.

There is nothing to install and no server to run.

Scouting notes are saved in your own browser, so they are not shared between people.

## Files

- `index.html`: the app
- `staff.js`: each club's front office, copied from the club's directory on MLB.com (dated). Seven clubs don't publish one, so their entries come from club announcements and news and list fewer people. To refresh it, ask Claude to "refresh staff.js"
- `contracts.js`: real contracts for every 40-man player (from Spotrac). Keep it next to `index.html`; if you open `index.html` on its own, it loads the copy from the live site instead. To refresh it, ask Claude to "update the contracts file"
- `archive/v1.html`: the first prototype (scores, standings, rosters), kept for reference

## Working on it together

Make changes on a new branch and open a pull request, so the other person can look before it goes into `main`. If you use Claude, ask it to "open a pull request" for your change.
