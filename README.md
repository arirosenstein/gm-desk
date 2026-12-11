# GM Desk

A front-office dashboard for following Major League Baseball like a general manager. It is one web page, `index.html`, that pulls live data from MLB's public Stats API (statsapi.mlb.com) every time you open it.

## What's in it

- **Scores**: today's games with linescores
- **Standings**: every division
- **Roster**: the 40-man roster for any team
- **Farm system**: minor league affiliates and prospects
- **Advanced stats**: sortable tables with percentile shading (WAR, wRC+, FIP, expected stats)
- **Trade finder**: spots each team's needs and builds offers from its farm system
- **Scouting**: search any player, see estimated 20-80 grades, and keep personal notes
- **Transactions**: the latest league moves
- **Economics**: ticket, beer, hot dog, parking and jersey prices with what-if sliders, the most profitable ticket price, a revenue and cost breakdown (revenue sharing and luxury tax included), and a league comparison

Contract years, scouting grades and all Economics money figures are estimates (Economics attendance and seat counts are real). The free MLB data does not include salaries or real scout grades.

## How to open it

1. Download `index.html` (or clone this repository).
2. Double-click it. It opens in your web browser.
3. You need an internet connection, because the data loads live from MLB.

There is nothing to install and no server to run.

Scouting notes are saved in your own browser, so they are not shared between people.

## Files

- `index.html`: the app
- `archive/v1.html`: the first prototype (scores, standings, rosters), kept for reference

## Working on it together

Make changes on a new branch and open a pull request, so the other person can look before it goes into `main`. If you use Claude, ask it to "open a pull request" for your change.
