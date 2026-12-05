import "dotenv/config";
import express from "express";
import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const app = express();
const port = Number(process.env.PORT) || 3001;
const serverDirectory = path.dirname(fileURLToPath(import.meta.url));
const projectDirectory = path.resolve(serverDirectory, "..");
const bookingsFile = path.join(serverDirectory, "data", "bookings.jsonl");
const services = new Set([
  "Personalized skin consultation",
  "Glow & hydration facial",
  "Targeted skin treatment",
  "Beauty & wellness care",
]);

function isValidDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00.000Z`);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

app.use(express.json({ limit: "10kb" }));

app.get("/api/health", (request, response) => {
  response.json({ status: "ok" });
});

app.post("/api/bookings", async (request, response, next) => {
  const { name, phone, service, preferredDate = "", message = "" } = request.body ?? {};
  const phoneDigits = typeof phone === "string" ? phone.replace(/\D/g, "") : "";

  if (
    typeof name !== "string" ||
    name.trim().length < 2 ||
    name.trim().length > 80 ||
    typeof phone !== "string" ||
    !/^[+0-9()\-\s]{7,24}$/.test(phone.trim()) ||
    phoneDigits.length < 7 ||
    phoneDigits.length > 15 ||
    typeof service !== "string" ||
    !services.has(service) ||
    typeof preferredDate !== "string" ||
    (preferredDate !== "" && !isValidDate(preferredDate)) ||
    typeof message !== "string" ||
    message.trim().length > 1000
  ) {
    response.status(400).json({ error: "Please check your details and try again." });
    return;
  }

  const booking = {
    id: crypto.randomUUID(),
    name: name.trim(),
    phone: phone.trim(),
    service,
    preferredDate,
    message: message.trim(),
    createdAt: new Date().toISOString(),
  };

  try {
    await mkdir(path.dirname(bookingsFile), { recursive: true });
    await appendFile(bookingsFile, `${JSON.stringify(booking)}\n`, "utf8");
  } catch (error) {
    next(error);
    return;
  }

  response.status(201).json({
    message: "Your request has been received. We’ll be in touch to confirm your visit.",
    bookingId: booking.id,
  });
});

app.use(express.static(path.join(projectDirectory, "dist")));
app.use((request, response, next) => {
  if (request.method !== "GET" || request.path.startsWith("/api/")) {
    next();
    return;
  }

  response.sendFile(path.join(projectDirectory, "dist", "index.html"), (error) => {
    if (error) next(error);
  });
});

app.use((error, request, response, next) => {
  const status = Number.isInteger(error.status) ? error.status : 500;
  if (status >= 500) console.error("Request failed:", error);
  response.status(status).json({
    error: status === 400 ? "Invalid request." : "Something went wrong. Please try again.",
  });
});

app.listen(port, () => {
  console.log(`New Life booking API listening on http://localhost:${port}`);
});
