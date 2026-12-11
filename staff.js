/* Front-office staff for each MLB club.
   MLB's free data feed lists coaches and some medical staff, but not front offices,
   so this file is a snapshot of each club's own front-office directory on mlb.com
   (baseball operations and ownership only; business-side staff left out).
   Seven clubs have no directory page; their entries come from club announcements
   and news reports (src: 'news'), and list only the people those reports name.
   Each person: [name, title, note]. The note is optional context.
   Refresh: ask Claude to "refresh staff.js". */
window.GM_STAFF={asOf:'2026-12-11',clubs:{
108:{src:'news',url:'https://www.mlb.com/news/angels-decline-manager-kurt-suzuki-contract-option',
 alert:'Rebuilding leadership: GM search under way, then a new manager and coaching staff. Sale to Kroenke Sports & Entertainment expected to close in early 2027.',
 people:[["Arte Moreno","Owner","Agreed to sell the club to Kroenke Sports & Entertainment (expected early 2027)"],
 ["Molly Jolly","President"],
 ["John Mozeliak","Baseball Operations Consultant / Interim General Manager","Hired June 26, 2026 after Perry Minasian was dismissed; contract runs through December and he will not be the permanent GM. Ran the Cardinals' baseball ops for 18 seasons (2011 World Series)."],
 ["David Haynes","Assistant General Manager","Focus: major-league roster"],
 ["Joey Prebynski","Assistant General Manager","Focus: player development"],
 ["Matt Swanson","Assistant General Manager","Oversees amateur, pro and international scouting (promoted Aug 2026); Angels scouting director 2016-21"],
 ["Michael Lord","Assistant General Manager","Promoted Aug 2026"],
 ["Tim McIlvaine","Director, Amateur Scouting"],
 ["Kurt Suzuki","Special Assistant (offered)","Managed the club in 2026; option declined Oct 2026"]]},
117:{src:'directory',url:'https://www.mlb.com/astros/team/front-office',people:[
 ["Jim Crane","Owner and Chairman"],["Jeff Bagwell","Senior Advisor, Ownership and Baseball Operations"],["Craig Biggio","Special Advisor, Baseball Operations"],
 ["Randy Flores","General Manager"],["Matt Bayer","Assistant General Manager"],["Charles Cook","Assistant General Manager"],["Gavin Dickey","Assistant General Manager"],
 ["Will Sharp","Special Assistant to the General Manager"],["Anthony Cacchione","Senior Director, Baseball Operations"],["J.J. Ruby","Senior Director, Research & Development"],
 ["Matt Hogan","Senior Director, Player Personnel"],["Aaron DelGiudice","Director, Player Personnel"],["Cam Pendino","Director, Amateur Scouting"],["Caridad Cabrera","Director, Latin American Operations"],
 ["Sam Niedorf","Director, Player Development"],["Derrick Fong","Director, Minor League Operations"],["Brad DeWeese","Director, Sports Medicine and Performance"],["Dr. David Lintner","Head Team Physician"]]},
133:{src:'news',url:'https://www.mlb.com/news/cam-castro-new-a-s-gm',
 alert:'New baseball-ops leadership this offseason: Taylor Smith (Oct 2026) and Cam Castro (Nov 2026). David Forst left in Aug 2026.',
 people:[["John Fisher","Owner"],["Marc Badain","President"],
 ["Taylor Smith","President of Baseball Operations","Hired Oct 2026, age 31; previously a Red Sox assistant GM"],
 ["Cam Castro","General Manager","Hired Nov 4, 2026, age 36; previously Brewers SVP of player development and performance; former Driveline trainer"],
 ["Dan Feinstein","Front office (interim GM Aug-Oct 2026)"]]},
141:{src:'directory',url:'https://www.mlb.com/bluejays/team/front-office-directory',people:[
 ["Edward Rogers","Chairman"],["Mark Shapiro","President & CEO"],["Ross Atkins","Executive Vice President, Baseball Operations & General Manager"],
 ["Tony LaCava","Senior Vice President, Player Personnel"],["James Click","Vice President, Baseball Strategy"],["Jeremy Reesor","Vice President, Baseball Operations"],
 ["Joe Sheehan","Assistant General Manager"],["Michael Murov","Assistant General Manager"],["Drew MacPhail","Assistant General Manager"],
 ["Ryan Bricker","Senior Director, Strategy & Analytics"],["Peter Saunders","Senior Director, Baseball Systems"],["Adam Yudelman","Director, Baseball Research"],
 ["Marc Tramuta","Director, Amateur Scouting"],["Sandy Rosario","Director, Latin American Operations"],
 ["Charlie Wilson","Senior Director, Minor League Operations"],["Joe Sclafani","Director, Player Development"],["Justin Lehr","Director, Pitching"],["Craig Parry","Director of Hitting"],
 ["Andrew Pipkin","Major League Director of Health and Performance"],["Clare Padmore","Director, Performance Sciences"],["Jose Julian Ministral","Head Athletic Trainer"]]},
144:{src:'directory',url:'https://www.mlb.com/braves/team/front-office',people:[
 ["Terry McGuirk","Chairman"],["Derek Schiller","President & CEO"],["Alex Anthopoulos","President, Baseball Operations & General Manager"],
 ["Adam Sonabend","Assistant General Manager, Major League Baseball"],["Michael Schwartze","Assistant General Manager, Player Personnel"],["Ben Sestanovich","Assistant General Manager, Player Development"],
 ["Pete Putila","Assistant General Manager, International Scouting"],["Jason Paré","Assistant General Manager, Research & Development"],["Mike Fast","Senior Vice President, Baseball Development"],
 ["Ronit Shah","Vice President, Amateur Scouting"],["Jonathan Cruz","Director, Latin American Scouting"],["Colin Wyers","Director, Baseball Development"],["Ron Knight","Director, Minor League Operations"],
 ["George Poulis","Director, Player Health / Head Athletic Trainer"],["Dr. Gary Lourie","Head Team Physician"],["Chipper Jones","Special Assistant, Baseball Operations"]]},
158:{src:'directory',url:'https://www.mlb.com/brewers/team/front-office',people:[
 ["Mark Attanasio","Chairman and Principal Owner"],["Rick Schlesinger","President, Business Operations"],["Matt Arnold","President, Baseball Operations and General Manager","Reigning World Series champions (2026)"],
 ["Karl Mueller","Assistant General Manager"],["Matt Kleine","Assistant General Manager"],["Will Hudgins","Assistant General Manager"],["Matt Klentak","Executive Advisor to the General Manager"],["Doug Melvin","Special Assistant to the General Manager"],
 ["Tom Flanagan","Senior Vice President, Player Operations and Baseball Administration"],["Tod Johnson","Vice President, Amateur Acquisition"],["James Armstrong","Vice President, Domestic and International Scouting"],
 ["Ethan Bein","Vice President, Baseball Research and Evaluation"],["Andrew Fox","Vice President, Baseball Research and Development"],["Phil Hauser","Senior Director, Baseball Systems"],
 ["Manuel Vargas","Senior Director, Latin America Operations"],["Isaac Salazar","Director, Player Performance"],["Dr. William Raasch","Head Team Physician"]],
 alert:'Player development lead Cam Castro left for the A’s GM job in Nov 2026; the club directory has not named a replacement.'},
138:{src:'directory',url:'https://www.mlb.com/cardinals/team/front-office',people:[
 ["William O. DeWitt Jr.","Chairman and Principal Owner"],["William O. DeWitt III","Chief Executive Officer"],["Chaim Bloom","President of Baseball Operations"],
 ["Rob Cerfolio","General Manager"],["Moisés Rodríguez","Assistant General Manager"],["Kevin Seats","Senior Director, Baseball Research and Development"],
 ["Zach Mortimer","Director, Amateur Acquisition"],["Larry Day","Director, Player Development"],["Matt Pierpont","Director, Pitching"],["Dalton Hurd","Director, Hitting"],["Carl Kochan","Director, Performance"],
 ["Adam Olsen","Director, Medical Services / Head Athletic Trainer"],["Dr. Shalen Kouk","Head Team Physician"],["Willie McGee","Special Assistant to the President, Baseball Operations"],["Yadier Molina","Special Assistant to the President, Baseball Operations"]]},
112:{src:'directory',url:'https://www.mlb.com/cubs/team/front-office',people:[
 ["Tom Ricketts","Chairman"],["Jed Hoyer","President, Baseball Operations"],["Carter Hawkins","General Manager","GM since Oct 2021"],
 ["Ehsan Bokhari","Assistant General Manager"],["Garrett Chiado","Assistant General Manager"],["Greg Davey","Vice President, Baseball Operations"],["Meghan Jones","Vice President, Baseball Strategy"],
 ["Tyler Zombro","Vice President, Pitching Strategy"],["Matt Dorey","Vice President, Player Personnel"],["Dan Kantrovitz","Vice President, Scouting"],["Andrew Bassett","Vice President, Global Pro Acquisition"],
 ["Chris Moore","Vice President, Research & Development"]],
 alert:'Assistant GM Jared Banner (Orioles GM) and player development director Jason Kanzler (Mariners manager) left in Oct-Nov 2026.'},
109:{src:'news',url:'https://www.mlb.com/dbacks/news/mike-hazen-gets-contract-extension-as-d-backs-gm',people:[
 ["Ken Kendrick","Managing General Partner"],["Derrick Hall","President & CEO"],["Mike Hazen","Executive Vice President & General Manager","Hired Oct 2016 from the Red Sox; extended through 2028"],
 ["Amiel Sawdaye","Senior Vice President & Assistant General Manager","Was a finalist for the Rockies GM job in 2025 and stayed"],["Jason McLeod","Special Assistant to the General Manager","Former Cubs scouting and player development head"]]},
119:{src:'directory',url:'https://www.mlb.com/dodgers/team/front-office',people:[
 ["Mark Walter","Owner & Chairman"],["Stan Kasten","President & CEO"],["Andrew Friedman","President, Baseball Operations","Joined Oct 2014 after running the Rays"],["Brandon Gomes","Executive Vice President & General Manager","Former Rays pitcher"],
 ["Jeffrey Kingston","VP & Assistant General Manager"],["Alex Slater","VP & Assistant General Manager"],["Damon Jones","VP & Assistant General Manager, Baseball Legal Counsel"],["Billy Gasparino","VP & Assistant General Manager"],
 ["David Finley","Vice President, Scouting"],["Galen Carr","Vice President, Player Personnel"],["Will Rhymes","Vice President, Player Development"],["Brandon McDaniel","Vice President, Player Performance"],["Raul Ibanez","VP, Baseball Development & Special Projects"],
 ["Zachary Fitzpatrick","Director, Amateur Scouting"],["Ismael Cruz","Vice President, International Scouting"],["Matt McGrath","Director, Player Development"],["Richard Anderson","Director, Quantitative Analysis"],["Ethan Levitt","Director, Baseball Strategy and Information"],
 ["Megan Schroeder","Senior Director, Performance Science"],["Thomas Albert","Head Athletic Trainer"],["Dr. Neal ElAttrache","Executive Director of Medical Services"]]},
137:{src:'directory',url:'https://www.mlb.com/giants/team/front-office',people:[
 ["Greg Johnson","Chairman"],["Larry Baer","President & CEO"],["Buster Posey","President of Baseball Operations","Former Giants catcher (2009-21), named head of baseball ops after the 2024 season"],["Zack Minasian","General Manager"],
 ["Jeremy Shelley","SVP & Assistant General Manager"],["Paul Bien","Assistant General Manager, Baseball Analytics"],["Randy Winn","Vice President, Player Development"],
 ["Michael Holmes","Senior Director, Amateur Scouting"],["Hadi Raad","Director, Professional Scouting"],["Kyle Haines","Senior Director, Player Development"],["Simon Ricci","Director, Baseball Research"],
 ["Dave Groeschner","Vice President, Medical & Performance"],["Anthony Reyes","Head Athletic Trainer"],["Bobby Evans","Senior Advisor to the President of Baseball Operations"],["Ron Wotus","Senior Advisor to the President of Baseball Operations"]]},
114:{src:'directory',url:'https://www.mlb.com/guardians/team/front-office',people:[
 ["Paul Dolan","Owner / Chairman / CEO"],["David Blitzer","Vice Chairman"],["Chris Antonetti","President, Baseball Operations"],["Mike Chernoff","General Manager"],
 ["Matt Forman","EVP & Assistant General Manager"],["Sky Andrecheck","Assistant General Manager"],["Eric Binder","Assistant General Manager"],["James Harris","Assistant General Manager"],["Thomas Geringer","Assistant General Manager"],
 ["Paul Gillispie","SVP, Scouting Operations"],["Ethan Purser","Director, Amateur Scouting"],["Kyle Burris","VP, Baseball Research & Development"],["Keith Woolner","Principal Data Scientist"],
 ["Stephen Osterer","VP, Player Development / Farm Director"],["Alex Eckelman","SVP, Hitting"],["Ben Johnson","Director, Pitching Development"],
 ["Lonnie Soloff","SVP, Medical Services"],["Jeff Desjardins","Head Athletic Trainer"],["Neal Huntington","Special Assistant to the President / GM"]]},
136:{src:'news',url:'https://www.mlb.com/mariners/news/jason-kanzler-mariners-manager',people:[
 ["John Stanton","Chairman & Managing Partner"],["Kevin Martinez","President of Business Operations"],["Jerry Dipoto","President of Baseball Operations","Entering 12th season (since Sept 2015)"],["Justin Hollander","General Manager"]],
 alert:'New manager Jason Kanzler hired Nov 2026 (replaced Dan Wilson).'},
146:{src:'directory',url:'https://www.mlb.com/marlins/team/front-office',people:[
 ["Bruce Sherman","Chairman, Principal Owner & Control Person"],["Peter Bendix","President of Baseball Operations"],["Gabe Kapler","General Manager","Former Phillies and Giants manager"],
 ["Brian Chattin","Assistant General Manager"],["Sam Mondry-Cohen","VP, Player Personnel"],["Christian Lowe","VP, Analytics & Strategy"],["Frankie Piliere","VP, Amateur Forecasting & Player Evaluation"],
 ["Bryant Davis","Director, Baseball Research"],["Rachel Balkovec","Director, Player Development"],["Hector Crespo","Director, Minor League Operations"],
 ["Corey Tremble","Director, Medical Operations"],["LJ Petra","Head Athletic Trainer"]]},
121:{src:'directory',url:'https://www.mlb.com/mets/team/front-office',people:[
 ["Steven A. Cohen","Owner, Chairman and CEO"],["David Stearns","President, Baseball Operations","Joined for the 2024 season after leading the Brewers"],
 ["Eduardo Brizuela","Assistant General Manager"],["Jonathan Strangio","Assistant General Manager"],["Ben Zauzmer","Assistant General Manager"],["Kris Gross","Assistant General Manager, Scouting"],
 ["Derek Falvey","Senior Advisor, Baseball Operations","Former Twins president"],["Nate Horowitz","Senior Director, Player Personnel"],["Drew Toussaint","Director, Amateur Scouting"],
 ["Andrew Christie","Director, Player Development"],["Eric Jagers","VP, Pitching"],["Kevin Mahala","Director, Hitting"],["Sam Saskin","Director, Data Science"],
 ["Sean Bardenett","VP, Performance"],["Brian Chicklo","Director, Player Health"],["Joseph Golia","Head Athletic Trainer"],["Carlos Beltrán","Special Assistant to the President of Baseball Operations"]]},
120:{src:'news',url:'https://www.mlb.com/news/nationals-have-youngest-front-office-staff-in-baseball',people:[
 ["Mark Lerner","Managing Principal Owner"],["Paul Toboni","President of Baseball Operations","Hired 2025 from the Red Sox (AGM); youngest head of baseball ops in MLB"],
 ["Anirudh Kilambi","General Manager","Hired Dec 2025 at 31 from the Phillies (AGM)"],["Devin Pearson","Assistant General Manager","Hired 2025-26 offseason"],["Justin Horowitz","Assistant General Manager","Hired 2025-26 offseason"]]},
110:{src:'news',url:'https://www.mlb.com/orioles/news/jared-banner-named-orioles-general-manager',people:[
 ["David Rubenstein","Control Owner"],["Mike Arougheti","Ownership Partner"],["Mike Elias","President of Baseball Operations","GM from Nov 2018; promoted before the 2025 season"],
 ["Jared Banner","General Manager","Hired Oct 19, 2026 from the Cubs (AGM); leads player development, coaching and performance"],
 ["Sig Mejdal","VP & Assistant General Manager"],["Eve Rosenbaum","Assistant General Manager"],["Brendan Fournie","Assistant General Manager","Baseball economics, advance scouting, arbitration"],
 ["Matt Blood","VP, Player and Staff Development"],["Will Robertson","VP, Domestic Scouting","Runs Draft operations"]]},
135:{src:'directory',url:'https://www.mlb.com/padres/team/front-office',people:[
 ["José E. Feliciano","Control Person & Principal Owner"],["Kwanza Jones","Principal Owner"],["Erik Greupner","Chief Executive Officer"],
 ["A.J. Preller","President of Baseball Operations & General Manager","Hired Aug 5, 2014 from the Rangers"],["Josh Stein","EVP & Assistant General Manager"],["Nick Ennis","VP, Baseball Operations"],
 ["Pete DeYoung","VP, Professional Scouting"],["Cesar Rizik","Senior Director, Latin America Operations"],["Joshua Boyd","Senior Director, Pacific Rim Scouting"],
 ["Ryley Westman","VP, Player Development"],["Jose Rada","Director, Pitching Development"],["Cody Zupnick","Senior Director, Baseball R&D"],["Nathan Landau","Director, Sports Science"],
 ["Don Tricker","VP, Player Health & Performance"],["Mark Rogow","Head Athletic Trainer"],["Bud Black","Senior Advisor, Baseball Operations"],["Trevor Hoffman","Senior Advisor, Baseball Operations"]]},
143:{src:'directory',url:'https://www.mlb.com/phillies/team/front-office',people:[
 ["John Middleton","Managing Partner and CEO"],["David Dombrowski","President of Baseball Operations"],["Preston Mattingly","VP, General Manager","Son of Don Mattingly"],
 ["Ned Rice","VP, Business Operations & Assistant General Manager"],["Jorge Velandia","Assistant General Manager"],["Brian Barber","Assistant General Manager, Amateur Scouting"],
 ["Luke Murton","Assistant General Manager, Hitting"],["Dan Aucoin","Assistant General Manager, Research & Information"]]},
134:{src:'directory',url:'https://www.mlb.com/pirates/team/front-office',people:[
 ["Bob Nutting","Chairman of the Board"],["Travis Williams","President"],["Ben Cherington","General Manager","GM since Nov 2019; former Red Sox GM"],
 ["Sarah Gelles","SVP, Assistant General Manager"],["Kevan Graves","SVP, Assistant General Manager"],["Steve Sanders","SVP, Assistant General Manager"],["Bryan Stroh","SVP, Assistant General Manager"],
 ["Joe DelliCarri","VP, Scouting"],["Steve Williams","VP, Player Personnel"],["Michael Voltmer","VP, Pro Evaluation and Strategy"],["Dan Fox","VP, Strategy and Research"],["Kevin Tenenbaum","VP, Research and Development"],
 ["Michael Chernow","Director, Coaching and Player Development"],["Timothy McKeithan","Director, Hitting Development"],["Luke Novosel","Head Athletic Trainer"],["Dr. Patrick DeMeo","Medical Director"]]},
140:{src:'directory',url:'https://www.mlb.com/rangers/team/front-office',people:[
 ["Ray C. Davis","Managing Partner & Majority Owner"],["Chris Young","President, Baseball Operations","Former MLB pitcher"],["Ross Fenstermaker","General Manager"],
 ["Cole Figueroa","VP / Assistant General Manager"],["Dayton Moore","Senior Advisor, Baseball Operations","Former Royals GM"],["Kip Fagg","Senior Director, Amateur Scouting"],
 ["Nick Hundley","VP, Player Development"],["Josh Bonifay","Director, Player Development"],["Ryan Murray","Senior Director, Baseball R&D"],["RJ Walsh","Director, Baseball Analytics"],
 ["Napoleon Pichardo","VP, Performance"],["Matt Lucero","Head Athletic Trainer"],["Ian Kinsler","Special Assistant to the General Manager"],["Michael Young","Special Assistant to the General Manager"]]},
139:{src:'directory',url:'https://www.mlb.com/rays/team/front-office',people:[
 ["Patrick Zalupski","Principal Owner & Co-Chair"],["Bill Cosgrove","Co-Chair"],["Ken Babby","Chief Executive Officer"],
 ["Erik Neander","President, Baseball Operations","With the Rays since 2007; head of baseball ops since Sept 2021"],
 ["Will Cousins","VP, Assistant General Manager"],["Kevin Ibach","VP, Assistant General Manager"],["Chanda Lawdermilk","VP, Assistant General Manager"],["Hamilton Marx","VP, Assistant General Manager"],
 ["Jon Daniels","Senior Advisor, Baseball Operations","Former Rangers president"],["Chuck Ricci","Director, Amateur Scouting"],["Ryan Bristow","Director, Pro Personnel & Pro Scouting"],
 ["Jeff McLerran","Senior Director, Baseball Development"],["Jason Pellettiere","Director, Baseball Analytics"],["Winston Doom","Director, Pitching"],["George Pappas","Director, Minor League Operations"],
 ["Joe Myers","Senior Director, Baseball Performance Science"]]},
111:{src:'directory',url:'https://www.mlb.com/redsox/team/front-office',people:[
 ["John W. Henry","Principal Owner"],["Thomas C. Werner","Chairman"],["Sam Kennedy","Chief Executive Officer"],["Craig Breslow","President of Baseball Operations","Former MLB pitcher"],
 ["Raquel Ferreira","EVP, Assistant General Manager"],["Eddie Romero","EVP, Assistant General Manager"],["Michael Groopman","SVP, Assistant General Manager"],["Brian O'Halloran","EVP, Baseball Operations"],
 ["Andrew Mack","Head, Baseball Strategy"],["Dan Meyer","Senior Director, Baseball Analytics"],["Jake Bruml","Director, Amateur Scouting"],["Harrison Slutsky","Director, Professional Scouting"],
 ["Brian Abraham","Senior Director, Player Development"],["Ben Buck","Director, Pitching"],["Jason Ochart","Director, Hitting Development"],["Theo Epstein","Senior Advisor"]],
 alert:'Assistant GM Taylor Smith left to run the A’s baseball operations (Oct 2026).'},
113:{src:'news',url:'https://www.mlb.com/reds/news/reds-ceo-phil-castellini-talks-reds-future',people:[
 ["Phil Castellini","Control Owner & CEO","Took control from his father Bob Castellini in Feb 2026"],["Nick Krall","President of Baseball Operations","Head of baseball ops since after the 2020 season"],
 ["Brad Meador","SVP & General Manager","GM since Sept 2023"]]},
115:{src:'directory',url:'https://www.mlb.com/rockies/team/front-office',people:[
 ["Dick Monfort","Owner / Chairman & CEO"],["Charlie Monfort","Owner / General Partner"],["Walker Monfort","President"],
 ["Paul DePodesta","President of Baseball Operations","Named Nov 7, 2025; former Dodgers GM and Cleveland Browns executive"],["Josh Byrnes","General Manager","Joined Dec 3, 2025"],
 ["Ian Levin","Assistant General Manager, Baseball Operations","R&D, player development and amateur scouting"],["Tommy Tanous","Assistant General Manager, Player Development & Scouting"],
 ["Danny Montgomery","VP, Scouting"],["Rolando Fernandez","International scouting & operations"],["Scott Servais","Senior Director, Baseball Operations","Former Mariners manager"],
 ["Chris Forbes","Senior Director, Player Development"],["Brian Jones","Director, Research & Development"],["Keith Dugger","Head Athletic Trainer & Director, Medical Operations"]]},
118:{src:'directory',url:'https://www.mlb.com/royals/team/front-office',people:[
 ["John Sherman","Chairman and CEO"],["J.J. Picollo","President of Baseball Operations and General Manager","With the Royals since 2006"],
 ["Scott Sharp","SVP / Assistant GM"],["Dr. Daniel Mack","VP, Research & Development / Assistant GM"],["Lonnie Goldberg","VP, Player Personnel"],["Danny Ontiveros","VP, Scouting"],
 ["George Brett","VP, Baseball Operations"],["Brian Bridges","Director, Amateur Scouting"],["Jim Cuthbert","Director, Pro Personnel & Strategy"],["Christine Harris","Director, Research & Development"],
 ["Mitch Maier","Director, Player Development"],["Nick Leto","Director, Minor League Operations"],["Paul Gibson","Senior Director, Pitching Performance"],
 ["Brittany Bozzini","Director, Performance Science"],["Dr. Vincent Key","Head Team Physician"],["Mike Arbuckle","Senior Advisor to the General Manager"]]},
116:{src:'directory',url:'https://www.mlb.com/tigers/team/front-office',people:[
 ["Christopher Ilitch","Chairman and CEO"],["Scott Harris","President, Baseball Operations"],["Jeff Greenberg","General Manager"],
 ["Ryan Garko","Assistant GM & VP, Player Development"],["Rob Metzler","Assistant GM & VP, Scouting"],["Andrew Thomas","VP, Baseball Analytics"],["Alex Smith","VP, Baseball Strategy"],
 ["Dr. Georgia Giblin","VP, Health & Performance"],["Mark Conner","Director, Amateur Scouting"],["Brad Ciolek","Director, International Operations"],["Shane Farrell","Director, Player Development"],
 ["Kenny Graham","Director, Hitting"],["Jim Logue","Director, Baseball R&D"],["Brian Diefenbach","Director, Performance Science"],["Scott Bream","Senior Advisor to the President & GM"],
 ["Jim Leyland","Special Assistant to the President"],["Miguel Cabrera","Special Assistant to the President"]]},
142:{src:'directory',url:'https://www.mlb.com/twins/team/front-office',people:[
 ["Jim Pohlad","Control Owner"],["Tom Pohlad","Chairman & CEO"],["Jeremy Zoll","EVP, General Manager","GM since Nov 2024"],
 ["Alex Hassan","VP, Assistant General Manager"],["Sean Johnson","VP, Assistant General Manager"],["Josh Kalk","VP, Assistant General Manager"],["Jason Lee","SVP, Chief Strategy Officer"],
 ["Dane Sorensen","Director / Principal Research Lead, Baseball Research"],["Kevin Wright","Director, Predictive Analytics"],["Roman Barinas","Director, Latin American Scouting"],
 ["Brian Maloney","Director, Minor League & High Performance Operations"],["Tommy Bergjans","Director, Pitching Development (Minors)"],["Ian Kadish","Senior Director, Player Performance"],
 ["Dr. Chris Camp","Director, Medical High Performance"],["Nick Paparesta","Head Athletic Trainer"]],
 alert:'Derek Falvey, president since 2016, has left (now a Mets senior advisor).'},
145:{src:'directory',url:'https://www.mlb.com/whitesox/team/front-office',people:[
 ["Jerry Reinsdorf","Chairman"],["Chris Getz","EVP / General Manager","Former MLB second baseman"],
 ["Josh Barfield","Assistant General Manager"],["Carlos Rodriguez","Assistant General Manager"],["Jin Wong","Assistant General Manager"],["Brian Bannister","Senior Advisor to Pitching"],
 ["Dan Fabian","Senior Director, Baseball Operations"],["Matt Roffe","Director, Amateur Scouting"],["Gene Watson","Director, Player Personnel"],["Zach Jones","Interim Director, Research & Development"],
 ["Paul Janish","Director, Player Development"],["Ryan Fuller","Director of Hitting"],["Rod Larson","Director, Pitching Strategy"],["Geoff Head","Senior Director, Sports Performance"],
 ["James Kruk","Head Athletic Trainer"],["Jim Thome","Special Assistant to the GM"]]},
147:{src:'directory',url:'https://www.mlb.com/yankees/team/front-office',people:[
 ["Hal Steinbrenner","Managing General Partner / Chairperson"],["Randy Levine","President"],["Brian Cashman","EVP, Chief Baseball Officer / General Manager","GM since 1998"],
 ["Jean Afterman","SVP, Assistant General Manager"],["Michael Fishman","VP, Assistant General Manager"],["Tim Naehring","VP, Baseball Operations"],
 ["Damon Oppenheimer","VP, Domestic Amateur Scouting"],["Matt Daley","Director, Professional Scouting"],["Kevin Reese","VP, Player Development"],["Eric Schmitt","Director, Player Development"],
 ["David Grabiner","Director, Quantitative Analysis"],["Brian Nicosia","Director, Baseball Systems"],["Chad Bohling","Senior Director, Organizational Performance"],
 ["Brian Sabean","Executive Advisor to the General Manager","Former Giants GM"],["Omar Minaya","Senior Advisor, Baseball Operations"]]}
}};
