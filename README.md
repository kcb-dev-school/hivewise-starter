# Hivewise starter

Hivewise is a pretend Bristol start-up, made up for the Kharis Dev School Academy.
A sensor in a beehive weighs it and reads the temperature and humidity inside and outside every 15 minutes.
The app tells the beekeeper "honey's ready", "possible swarm", "hive moved" or "sensor quiet".

This repo is where the Hivewise web app starts. Your tickets build on it.
It is a learning project: nothing here is sold, and the data is made up.

## Using the template

1. On GitHub, press **Use this template**, then **Create a new repository** under your own account.
2. Clone your copy (download it to your computer) and open the folder in VS Code.
3. Open `index.html` in a browser. You should see the word Hivewise and not much else. That's the starting point.
4. Do each ticket on its own branch (a separate line of work), then open a pull request.

## What's in here

| File | What it's for |
| --- | --- |
| `index.html` | The page. The hive overview goes inside `<main id="app">`. |
| `styles.css` | Your styles. |
| `app.js` | Your JavaScript. `API_BASE` already points at the data feed. |
| `design/hive-overview.png` | The mock-up of the hive overview page. `hive-overview.html` is its source. |
| `tests/smoke.spec.js` | Playwright tests (code that clicks through the page for you). |
| `.github/workflows/test.yml` | Runs the tests on GitHub every time you push. |
| `config/` | Settings. |

## Where the data lives

All data comes from one public, read-only feed:

```
https://www.ai4e1.net/dev-school/api/hivewise/
```

- `?path=hives` lists the 30 hives (H01 to H30) in 8 apiaries (A1 to A8). Each hive has the nearest town, never an exact location.
- `?path=readings&hive=H01&from=2026-05-01&to=2026-05-07` gives readings every 15 minutes: `weight_kg`, `temp_in_c`, `temp_out_c`, `humidity_in_pct`, `battery_v`, `rssi` (signal strength). Times are UTC. At most 31 days per call.
- `?path=readings.csv&...` gives the same as a CSV file, ready for a spreadsheet.

The season runs from 1 March to 30 September 2026. The data is the same every time you ask.
Real hives misbehave, and so does this data. Some of what you find is on purpose.

Try it in the browser's console:

```js
fetch(API_BASE + '?path=hives').then((r) => r.json()).then(console.log);
```

## Running the tests

You need Node.js 20 or newer.

```
npm install
npx playwright install chromium
npm test
```

`npm test` starts a small local web server on port 3917 and runs every file in `tests/` on a desktop and a phone screen.
To look at your page the same way, run `npm run serve` and open http://localhost:3917.

When you add a feature, add a test for it. The checks on your pull request must be green before review.

## Pull requests

- One ticket, one pull request.
- Say what you changed and how a reviewer can check it.
- Add a line saying how you used AI.
- Ask a peer for review in Slack, in #help or your team channel.

## The practice-company rule

Hivewise is not real. If your work means contacting real people, such as beekeepers for a user interview,
say first that it's a Kharis Dev School learning project.
