# Protected routes

These public URLs must keep working. Verify them in every pull request that touches pages, navigation or configuration.

| Route | Page | Notes |
|---|---|---|
| `/` | Home | |
| `/projects/ebo-mini-track` | EBO Mini track | |
| `/projects/garage-door-sensor` | Garage door sensor | Bench-test writeup |
| `/projects/lattice-spheres` | Elijah's Bouncy Ball Project | **Printed on QR codes and signs. Keep this URL directly.** |
| `/projects/lattice-spheres/counter` | Marketplace sales counter | Tap-to-count tool for Elijah's booth; `noindex`, not linked from navigation. Sales stay in the device's browser storage. |
| `/services/3d-printing` | 3D printing quote tool | Rates and printers in `lib/printing/config.ts` |
| `/services/3d-scanning` | 3D scanning request | |

## Rules
- Do not rename or move a protected route. If a URL must change, add a tested permanent redirect from the old URL first and note it here.
- When adding a public page, add it to this table in the same pull request.
- Keep the canonical host as `https://www.archeinnovations.net`.
