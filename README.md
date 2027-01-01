# Follower City

**One house for every contributor.** Follower City is a small, dependency-free
open-source web app that renders a pastel isometric city in the browser.
Every house in the city belongs to a real contributor who added it through a
pull request.

![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)
![No dependencies](https://img.shields.io/badge/dependencies-none-blue.svg)
![Good first issues](https://img.shields.io/badge/contributions-welcome-brightgreen.svg)

## Why this project exists

Many people want to make their first open-source contribution but do not know
where to start. Follower City gives them a friendly first pull request with a
visible result: design a house, open a pull request, and watch your house
appear in the city when it is merged.

It is also a tiny, readable codebase for learning:

- Canvas 2D isometric rendering (no game engine, no build step)
- Data-driven UI: the whole city is described by `data/houses.json`
- Input validation in Python, run automatically on every pull request
- Accessible, responsive HTML/CSS that works on phones and desktops

## Run it locally

No installation and no build step. You only need Python 3 (or any static
file server):

```bash
git clone https://github.com/RICKY22248/follower-city.git
cd follower-city
python3 -m http.server 8000
```

Then open <http://localhost:8000> in your browser.

## Add your house

1. Fork this repository.
2. Open the live site and use **Design your house** to preview your house and
   copy the generated JSON snippet.
3. Paste the snippet into the `houses` array in `data/houses.json`.
   Pick an empty plot (`x` and `y` between 0 and 7) that nobody else uses.
4. Run the validator to check your entry:

   ```bash
   python3 scripts/validate_houses.py
   ```

5. Commit, push, and open a pull request. When it is merged, your house is
   part of the city.

Please read [CONTRIBUTING.md](CONTRIBUTING.md) before your first pull request.

## House format

```json
{
  "id": "your-github-username",
  "owner": "Your Name",
  "name": "Sunset Cottage",
  "plot": { "x": 4, "y": 2 },
  "wall": "#f6c177",
  "roof": "#c8553d",
  "floors": 2,
  "garden": "tree"
}
```

| Field    | Rules                                                        |
| -------- | ------------------------------------------------------------ |
| `id`     | Unique, lowercase letters, numbers and hyphens only          |
| `owner`  | Your name or GitHub username (max 40 characters)             |
| `name`   | A name for your house (max 40 characters)                    |
| `plot`   | `x` and `y` from 0 to 7; one house per plot                  |
| `wall`   | Hex colour, for example `#f6c177`                            |
| `roof`   | Hex colour, for example `#c8553d`                            |
| `floors` | 1, 2 or 3                                                    |
| `garden` | `tree`, `flowers` or `none`                                  |

## Project structure

```
follower-city/
|-- index.html                  Page structure
|-- styles.css                  Responsive styling, day/evening themes
|-- app.js                      Isometric city renderer + house designer
|-- data/houses.json            Every house in the city
|-- scripts/validate_houses.py  Validates houses.json (used in CI)
`-- .github/                    Issue/PR templates and CI workflow
```

## Roadmap

- [ ] Search and filter houses by owner
- [ ] Animated day/night cycle with lit windows
- [ ] Seasons: snow, rain and autumn modes
- [ ] A second district when the first 64 plots are full
- [ ] Contributor leaderboard generated from merged pull requests

## License

Released under the [MIT License](LICENSE). You are free to fork it and build
your own city for your community, classroom or event.
