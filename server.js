const http = require("http");
const N = require("./engine");
const send = (res, code, obj) => { res.writeHead(code, { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "Content-Type" }); res.end(JSON.stringify(obj, null, 2)); };
http.createServer((req, res) => {
  if (req.method === "OPTIONS") return send(res, 204, {});
  const url = req.url.split("?")[0];
  if (req.method === "GET") {
    if (url === "/health") return send(res, 200, { ok: true });
    if (url === "/api/kb") return send(res, 200, N.kb());
    if (url === "/api/helplines") return send(res, 200, N.helplines());
    return send(res, 404, { error: "not found" });
  }
  let b = ""; req.on("data", (c) => { b += c; if (b.length > 1e6) req.destroy(); });
  req.on("end", () => {
    let j; try { j = JSON.parse(b || "{}"); } catch (e) { return send(res, 400, { error: "invalid JSON" }); }
    if (url === "/api/analyze") return send(res, 200, N.analyze(j));
    if (url === "/api/bridge/verify") return send(res, 200, N.verifyBridge(j));
    send(res, 404, { error: "not found" });
  });
}).listen(process.env.PORT || 10000, () => console.log("Nyaya Sathi API on " + (process.env.PORT || 10000)));