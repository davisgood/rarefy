# Rarefy
Plain HTML, CSS and JavaScript. To put it on the web as an installable app, run `python3 release.py <output folder> https://web-address/` and upload the output folder. Each build gets its own version number, so installed copies update themselves the next time they are opened, never in the middle of a flight.

- `engine.js`: name, fuel, double burns, points, how high points take you, tier names, party settings (top of file), answer matching, daily schedule.
- `questions.js`: every question and answer. Harder ones end in `| storm`. Adding or removing questions reshuffles the daily schedule, including past flights.
- `flyers.js`: planes, satellites and the rest, with the height each one flies at.
- `weather.js`: the calm and stormy weather over the sky (rain, lightning, solar storms).
- `scene.js`: sky, light rays, height markers and balloon designs.
- `art/`: ray-traced pictures of the balloon, aircraft, clouds, land, Earth and Moon.
- `raytracer/`: the C++ ray tracer that makes them (not needed to run the site). Run `make.sh`.
- `style.css`: colours are at the top.
- `app.js`: the screens.

Progress is saved in each player's browser. There are no accounts, online rooms, payments or ads yet; those need a server.

## After a flight
`climb(d)` in `app.js` is the first screen after landing: the page scrolls the sky at ten pixels per point (`scene.set({ anchor, flags })` leaves the balloon where it landed and draws a line per answer), with a draggable bar on the right. `results(d)` holds the two charts. "Your flights" counts only flights finished in this browser (`save.flights`); comparing with other players needs a server.

## The app
`install.js` handles installing, offline play and updates; `app-files/` holds the icons, fonts, manifest and service worker. None of it runs when the game is shown inside a claude.ai page.

## Winds, landing and challenges
Before each question the player picks a calm or a stormy question (`daily`, `pairs` and `gain` in `engine.js`; points and drops are in `CONFIG.winds`). The result screen is also the next choice: calm, storm or land. Packs offer one wind per question. Challenge links carry the whole flight in the address (`inviteLink` and `readInvite` in `app.js`), so they need no server. They refer to questions by position, so only ever add questions at the end.
