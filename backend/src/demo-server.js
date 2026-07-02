const http = require("http");
const fs = require("fs");
const path = require("path");
const url = require("url");

const PORT = process.env.PORT || 4000;

function readJson(relPath) {
  const file = path.join(__dirname, "..", relPath);
  const raw = fs.readFileSync(file, "utf8");
  const normalized = raw.replace(/^\uFEFF/, "");
  return JSON.parse(normalized);
}

const dbPath = "base de datos.json";
const db = readJson(dbPath);
const state = {
  clients: db.clients || [],
  employees: db.employees || [],
  services: db.services || [],
  rooms: db.rooms || [],
  appointments: db.appointments || [],
};

function persist() {
  const out = JSON.stringify(
    {
      clients: state.clients,
      employees: state.employees,
      services: state.services,
      rooms: state.rooms,
      appointments: state.appointments,
    },
    null,
    2
  );
  fs.writeFileSync(path.join(__dirname, "..", dbPath), out, "utf8");
}

function json(res, statusCode, data) {
  const body = JSON.stringify(data);
  res.writeHead(statusCode, {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET,POST,PATCH,OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
  });
  res.end(body);
}

function notFound(res) {
  res.writeHead(404, {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*",
  });
  res.end(JSON.stringify({ error: "not_found" }));
}

function parseBody(req) {
  return new Promise((resolve) => {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk;
    });
    req.on("end", () => {
      if (!body) return resolve({});
      try {
        resolve(JSON.parse(body));
      } catch {
        resolve({});
      }
    });
  });
}

function serveStatic(req, res) {
  const parsed = url.parse(req.url);
  const filePath = path.join(__dirname, "..", "public", parsed.pathname === "/" ? "index.html" : parsed.pathname);
  if (!filePath.startsWith(path.join(__dirname, "..", "public"))) return notFound(res);
  if (!fs.existsSync(filePath)) return notFound(res);
  const ext = path.extname(filePath);
  const contentType = ext === ".css" ? "text/css" : ext === ".js" ? "application/javascript" : "text/html";
  res.writeHead(200, { "Content-Type": contentType });
  fs.createReadStream(filePath).pipe(res);
}

const server = http.createServer(async (req, res) => {
  if (req.method === "OPTIONS") {
    res.writeHead(200, {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET,POST,PATCH,OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    });
    return res.end();
  }

  if (req.url.startsWith("/api")) {
    const parsed = url.parse(req.url, true);

    if (req.method === "GET" && parsed.pathname === "/api/clients") return json(res, 200, state.clients);
    if (req.method === "GET" && parsed.pathname === "/api/employees") return json(res, 200, state.employees);
    if (req.method === "GET" && parsed.pathname === "/api/services") return json(res, 200, state.services);
    if (req.method === "GET" && parsed.pathname === "/api/rooms") return json(res, 200, state.rooms);
    if (req.method === "GET" && parsed.pathname === "/api/appointments") return json(res, 200, state.appointments);

    if (req.method === "PATCH" && parsed.pathname.startsWith("/api/appointments/")) {
      const id = parsed.pathname.split("/").pop();
      const body = await parseBody(req);
      const appt = state.appointments.find((a) => a.id === id);
      if (!appt) return notFound(res);

      if (body.employee_id !== undefined) appt.employee_id = body.employee_id;
      if (body.room_id !== undefined) appt.room_id = body.room_id;
      if (body.service_id !== undefined) appt.service_id = body.service_id;
      if (body.status !== undefined) appt.status = body.status;
      if (body.notes !== undefined) appt.notes = body.notes;
      if (body.assignee_email !== undefined) appt.assignee_email = body.assignee_email;
      if (body.start_at !== undefined) appt.start_at = body.start_at;
      if (body.end_at !== undefined) appt.end_at = body.end_at;

      persist();
      return json(res, 200, appt);
    }

    return notFound(res);
  }

  return serveStatic(req, res);
});

server.listen(PORT, () => {
  console.log(`Demo server running on http://localhost:${PORT}`);
});
