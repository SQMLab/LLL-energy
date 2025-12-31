# Annotely

Annotely is a two-part application for qualitative data annotation. The Next.js client lets researchers upload structured datasets (CSV, JSON/JSONL, Parquet), configure which columns matter, highlight keywords, assign labels, and capture multi-value codes/themes for every row. The Express/Prisma backend persists uploads in MySQL, keeps the raw file on disk, and exposes a REST API for labeling, coding, and exporting filtered slices of the dataset.

## Tech Stack

- **Client:** Next.js 16, React 19, Tailwind CSS, Radix UI, shadcn/ui, Dropzone,
  React Markdown, Lucide icons.
- **Server:** Express 5, TypeScript, Prisma ORM (MySQL), Multer, csv-parse,
  Socket.IO, Parquet reader.
- **Storage:** MySQL for metadata/rows, filesystem (`uploads/`) for raw files and
  optional configuration artifacts.

## Repository Layout

```
Annotely/
├─ client/          # Next.js app, hooks, components (Upload table, Labeler, Coder)
├─ server/          # Express API, Prisma schema, file-processing services
├─ package.json     # Root script to run client+server concurrently
└─ README.md
```

## Prerequisites

- Node.js 18+
- A MySQL 8+ instance reachable through `DATABASE_URL`

## Environment Variables

Create `.env` files before running either app.

### `server/.env`

```
DATABASE_URL="mysql://<user>:<password>@localhost:3306/annotely"
PORT=4000
CLIENT_ORIGIN=http://localhost:3000
WS_PATH=/ws

UPLOAD_PATH=uploads
CONFIG_PATH=config
```

- `DATABASE_URL` (required) – Prisma connection string.
- `PORT` – Express listening port (default `4000`).
- `CLIENT_ORIGIN` – used by CORS and Socket.IO.
- `WS_PATH` - Websocket connection url.
- `UPLOAD_PATH`/`CONFIG_PATH` – customize where parsed files/configs are stored.

### `client/.env`

```
NEXT_PUBLIC_BASE_URL=http://localhost:4000
NEXT_PUBLIC_API_BASE_URL=http://localhost:4000
```

Both values should point to the running API. The UI uses `NEXT_PUBLIC_BASE_URL`
for most requests and `NEXT_PUBLIC_API_BASE_URL` inside the CSV export helpers.

## Installation and Setup

```bash
git clone https://github.com/masud70/Annotely.git
cd Annotely

# Install dependencies and setup database
npm run setup

# Build the application
npm run build
```

## Running the Apps

### Development Server

From the repository root:
```bash
npm run dev
```

### Build Version

From the repository root:
```bash
npm start
```

This runs both:

- `client` – Next.js dev server on `http://localhost:3000`
- `server` – Express API on `http://localhost:4000` (with Socket.IO at `/ws`)

### Individual processes

```bash
# client/
npm dev        # or pnpm build && pnpm start

# server/
npm dev        # tsx watch src/server.ts
npm build
npm start
```

## Typical Workflow

1. **Upload data** – drag a CSV/JSON/Parquet file onto the home Dropzone. The
   backend stores metadata in MySQL (`File`, `Row` tables) and the raw file under
   `uploads/`.
2. **Configure** – open `Configure` from the uploads table, select which columns
   to display, set the key column, choose a highlight color, add keywords (literal
   strings or regex), and define labels. Saving issues a `PATCH /dataset/config/:id`.
3. **Label** – navigate to `/dataset/label/:id`. The UI fetches
   `GET /label/:id`, renders Markdown for each column, highlights keywords, and
   posts changes to `POST /label/update`.
4. **Code & Theme** – `/dataset/coding/:id` uses the same dataset payload but
   surfaces `CodeInput` components tied to `POST /code/updateCode` and
   `POST /code/updateTheme`, offering tag suggestions from existing values.
5. **Export** – use the “Export file” dialog on either labeling view to call
   `POST /dataset/export/:id` with chosen columns plus a row range; the server
   streams a CSV containing your annotations (`_label`, `_code`, `_theme`).
6. **Manage datasets** – `GET /dataset` powers the uploads table; delete a file
   via `DELETE /dataset/delete/:id`.

---

Happy annotating! Let us know if you automate a new workflow or extend the API –
the modular `/dataset`, `/label`, and `/code` services were designed to be easy
to build on.
