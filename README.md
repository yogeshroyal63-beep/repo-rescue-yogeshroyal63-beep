# Campus Canteen

Campus Canteen is a small Node.js application for browsing the daily menu and
checking canteen orders.

## Tech stack

- Node.js
- Built-in HTTP server
- JSON data files

## Setup

1. Install Node.js 20 or newer.
2. Run `npm install` to install local tooling and create the lock file.
3. Copy `.env.example` to `.env` and fill in the values used by your environment.

## Run

```sh
npm start
```

Open `http://localhost:3000`.

## Checks

```sh
npm test
npm run lint
```

## Environment variables

- `PORT`: HTTP server port (default: `3000`)
- `DB_HOST`: Database host
- `DB_USER`: Database user
- `DB_PASSWORD`: Database password
- `RAZORPAY_KEY_SECRET`: Payment provider secret

Keep real values in `.env`. Never commit `.env` or credentials.

## API

- `GET /health` - service health
- `GET /menu` - formatted menu items
- `GET /orders` - current orders

## Architecture

HTTP routing is in `src/routes`, reusable business logic is in
`src/services`, shared utilities are in `src/utils`, and static product data is
under `data/`. Tests are in `tests/`.

The approved product requirement is documented in [docs/PRD.md](docs/PRD.md).
