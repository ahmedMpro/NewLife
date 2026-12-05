# New Life Beauty Clinic

A React landing page for New Life Beauty Clinic, with a Three.js hero detail and
an Express API for appointment requests.

## Run locally

1. Install Node.js 20 or newer.
2. Run `npm install`.
3. Copy `.env.example` to `.env` if you want to configure the clinic's
   WhatsApp number or API port. The WhatsApp number uses international digits
   without punctuation; the default is Egypt's `+20 12 0001 8625`.
4. Run `npm run dev` and open the URL printed by Vite.

For a production build, run `npm run build` followed by `npm start`. The
Express server serves the built site and the `/api` endpoints on the configured
port.

## Appointment requests

`POST /api/bookings` accepts a JSON body with `name`, `phone`, and `service`.
`preferredDate` and `message` are optional. Valid requests are appended to
`server/data/bookings.jsonl`; that local data directory is excluded from Git.
`GET /api/health` reports whether the API is running.

The booking form collects contact details and submits the request to the API;
the WhatsApp links offer a separate direct chat option. Configure production
storage and deployment security before using the local JSONL file for real
customer data.
