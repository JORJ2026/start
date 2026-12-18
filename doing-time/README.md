# DoingTime

The jail from [LockDown](../lockdown/), as its own game. Produced by Jack Orville Rose Jr.

- **One Year Inside:** a one-year sentence across five jails, with classification, transfers, seven jobs, seven programs, good time, visits and the parole board. It saves every morning.
- **Other sentences:** Forty-Eight Hours, One Week, Two Weeks, Straight to the Hole, and The Breakout. Short sentences are not saved part-way.
- **Settings:** who goes in, which jail, clock speed, minimap and the first-day checklist, plus sound, controls, screen filters and accessibility.

Saves are separate from LockDown's. If LockDown has a saved year in the same browser, the title screen offers to copy it over.

## Building

`index.html` is the whole game. It is built from LockDown's source in `../lockdown/src` plus `src/doingtime.js`:

```
python3 build.py
```

Run it after changing either one. Changes to LockDown's jail reach DoingTime the next time it is built.
