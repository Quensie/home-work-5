/*const app = null;// create server object

module.exports = app;*/
const http = require("http");
const fs = require("fs");

function send(res, status, body) {
  res.writeHead(status, { "Content-Type": "text/html" });
 res.end(String(body));
}
const UNKNOWN = "Operation unknown";
function handleCalc(res, params) {
  const a = Number(params.get("a"));
  const b = Number(params.get("b"));
  switch (params.get("operation")) {
  case "add":
  return send(res, 200, a + b);
    case "sub":
 return send(res, 200, a - b);
  case "mul":
   return send(res, 200, a * b);
  case "div":
   return send(res, 200, a / b);
    default:
  return send(res, 400, UNKNOWN);
  }
}
function handleFs(res, params) {
  const operation = params.get("operation");
  const filename = params.get("filename");
  const text = params.get("text") ?? "";
  if (!filename) {
    return send(res, 400, UNKNOWN);
  }
  switch (operation) {
    case "create":
      return fs.writeFile(filename, text, (err) => {
        if (err) return send(res, 400, UNKNOWN);
        send(res, 201, `${filename} was created`);
      });
    case "read":
      return fs.readFile(filename, "utf8", (err, data) => {
        if (err) return send(res, 400, "File not found");
        send(res, 201, data);
      });
    default:
      return send(res, 400, UNKNOWN);
  }
}
const app = http.createServer((req, res) => {
  const url = new URL(req.url, "http://localhost");

  switch (url.pathname) {
    case "/calc":
      return handleCalc(res, url.searchParams);
    case "/fs":
      return handleFs(res, url.searchParams);
    default:
      return send(res, 400, UNKNOWN);
  }
});
module.exports = app;
