const http = require("http");
const fs = require("fs");
const path = require("path");
const { products, policies, faqs } = require("./data");

const port = Number(process.env.PORT || 3000);
const rootDir = path.join(__dirname, "..");
const frontendDir = path.join(rootDir, "frontend");
const ordersPath = path.join(rootDir, "sample-orders.json");

function readOrders() {
  return JSON.parse(fs.readFileSync(ordersPath, "utf8"));
}

function sendJson(res, status, payload) {
  const body = JSON.stringify(payload, null, 2);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": "*",
  });
  res.end(body);
}

function sendStatic(res, pathname) {
  const requestedPath = pathname === "/" ? "/index.html" : pathname;
  const filePath = path.normalize(path.join(frontendDir, requestedPath));

  if (!filePath.startsWith(frontendDir)) {
    sendJson(res, 403, { error: "Forbidden" });
    return;
  }

  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    sendJson(res, 404, { error: "Not found" });
    return;
  }

  const ext = path.extname(filePath).toLowerCase();
  const contentTypes = {
    ".html": "text/html; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
  };

  res.writeHead(200, { "Content-Type": contentTypes[ext] || "application/octet-stream" });
  fs.createReadStream(filePath).pipe(res);
}

function router(req, res) {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const pathname = url.pathname;

  if (pathname === "/api/health") {
    sendJson(res, 200, { status: "ok", service: "SupportNest Demo Store API" });
    return;
  }

  if (pathname === "/api/products") {
    sendJson(res, 200, { products });
    return;
  }

  if (pathname === "/api/policies") {
    sendJson(res, 200, { policies });
    return;
  }

  if (pathname === "/api/faqs") {
    sendJson(res, 200, { faqs });
    return;
  }

  if (pathname === "/api/orders") {
    sendJson(res, 200, { orders: readOrders() });
    return;
  }

  if (pathname.startsWith("/api/orders/")) {
    const orderId = decodeURIComponent(pathname.replace("/api/orders/", "")).toUpperCase();
    const order = readOrders().find((item) => item.order_id.toUpperCase() === orderId);
    if (!order) {
      sendJson(res, 404, { error: { code: "not_found", message: "Order was not found." } });
      return;
    }
    sendJson(res, 200, order);
    return;
  }

  sendStatic(res, pathname);
}

http.createServer(router).listen(port, () => {
  console.log(`SupportNest Demo Store running at http://localhost:${port}`);
});
