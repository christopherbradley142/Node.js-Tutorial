const http = require("http");

// 1. Create the Server
const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("Hello World");
});

// 2. Define the port and Host
const port = 3000;
const host = "localhost";

// 3. Start the server
server.listen(port, host, () => {
  console.log("Server running at http://${host}:${port}/");
});
