# GM Desk

A front-office dashboard for following Major League Baseball like a general manager. It is one web page, `index.html`, that pulls live data from MLB's public Stats API (statsapi.mlb.com) every time you open it.

## What's in it

- **Scores**: today's games with linescores
- **Standings**: every division
- **Roster**: the 40-man roster for any team
- **Payroll**: every club's estimated payroll grouped by position, compared with MLB, league and division averages, with cost per WAR, the luxury tax line and a 30-club table. a chart of money committed each year until the last contract ends, and a year-by-year table. Type in a real salary or contract end year to replace any estimate, one at a time or by pasting a list
- **Farm system**: minor league affiliates and prospects
- **Advanced stats**: sortable tables with percentile shading (WAR, wRC+, FIP, expected stats)
- **Trade finder**: spots each team's needs, builds offers from its farm system, and shows each offer's payroll impact (with a preview on the Payroll tab)
- **Free agency**: the best players on the market this offseason (MLB's real free agent list, with who has signed and where) and the three offseasons after that (from contract end years: the ones you typed on the Payroll tab, MLB's signing notes, or service-time estimates). Ranked by projected WAR, with estimated price and years, a tag when a player fills one of your club's weakest spots, and an "Add to my payroll" preview
- **Scouting**: search any player, see estimated 20-80 grades, and keep personal notes
- **Transactions**: the latest league moves
- **Economics**: ticket, beer, hot dog, parking and jersey prices with what-if sliders, the most profitable ticket price, a revenue and cost breakdown (revenue sharing and luxury tax included), and a league comparison
- **Tickets**: a simplified map of each club's ballpark with sections grouped by level (behind home plate, field level, club, upper deck, bleachers and park features like Fenway's Monster seats). Click a section and change its price to see estimated fans, ticket money and the best price for that section. Prices are saved in your browser, and the average can be sent to the Economics tab
- **Finances**: each club's estimated income statement, balance sheet, cash flow, debt, payroll commitments and franchise value, built on Forbes' 2026 valuations and the Economics and Payroll tabs' numbers

Contract years, salaries, free agent prices and projections, scouting grades, Tickets section prices and demand, and all Economics and Finances money figures are estimates. Ballpark maps are rough sketches, not official seating charts (Economics attendance and seat counts are real). The free MLB data does not include salaries or real scout grades. Payroll estimates are tuned to the Opening Day payrolls in the AP's 2026 salary study, and any salary you type in is saved in your own browser.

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
