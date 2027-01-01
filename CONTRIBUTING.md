# Contributing to Follower City

Thank you for helping the city grow. This project is designed to be a
friendly first open-source contribution, so questions are always welcome.

## Add your house (first pull request)

1. Fork the repository and clone your fork.
2. Create a branch: `git checkout -b add-my-house`
3. Add **one** house entry to `data/houses.json` (see the README for the
   format). Use the **Design your house** tool on the site to preview it and
   copy a ready-made JSON snippet.
4. Choose an empty plot. If your plot is taken, the validator will tell you.
5. Run `python3 scripts/validate_houses.py` and fix anything it reports.
6. Commit with a clear message, for example `Add Sunset Cottage for @you`.
7. Push and open a pull request using the template.

## House rules

- One house per person, so everybody gets a fair plot.
- Use your own name or username. Do not impersonate other people.
- Keep house names friendly and suitable for all ages.
- Do not change or remove other contributors' houses.
- A house entry on its own is a complete contribution. You do not need to
  change any code.

## Code contributions

Bug fixes, accessibility improvements and roadmap features are welcome.
Please open an issue first for larger changes so we can agree on the approach.
Keep the project dependency-free: plain HTML, CSS and JavaScript only, and
Python 3 standard library for scripts.

## Review process

Every pull request runs the house validator automatically. A maintainer then
checks that the entry follows the house rules and merges it. Once merged,
your house appears in the city and you are officially a resident.
