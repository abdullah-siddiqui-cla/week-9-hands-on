const http = require("http");
const fs = require("fs");
const path = require("path");
const ejs = require("ejs");

const PORT = 3021;

const books = [
  { title: "To Kill a Mockingbird", author: "Harper Lee" },
  { title: "1984", author: "George Orwell" },
  { title: "Moby Dick", author: "Herman Melville" },
];

function pathnameOnly(url) {
  return url.split("?")[0];
}

function publicFilePath(urlPath) {
  if (!urlPath.startsWith("/public")) return null;
  const relative = urlPath.slice("/public".length).replace(/^\/+/, "") || "index.html";
  if (relative.includes("..")) return null;
  const full = path.resolve(__dirname, "public", relative);
  const root = path.resolve(__dirname, "public");
  if (!full.startsWith(root)) return null;
  return full;
}

function mimeType(filePath) {
  switch (path.extname(filePath).toLowerCase()) {
    case ".css":
      return "text/css; charset=utf-8";
    case ".js":
      return "text/javascript; charset=utf-8";
    case ".html":
      return "text/html; charset=utf-8";
    default:
      return "application/octet-stream";
  }
}

function sendFile(res, filePath) {
  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("File not found");
      return;
    }
    res.writeHead(200, { "Content-Type": mimeType(filePath) });
    res.end(data);
  });
}

function renderBooksList(res) {
  const templatePath = path.join(__dirname, "views", "books.ejs");
  fs.readFile(templatePath, "utf8", (err, template) => {
    if (err) {
      res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Could not load template");
      return;
    }
    const html = ejs.render(template, { books });
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(html);
  });
}

const server = http.createServer((req, res) => {
  console.log(`${req.method} ${req.url}`);

  const urlPath = pathnameOnly(req.url);

  if (req.method === "GET" && urlPath === "/books/new") {
    sendFile(res, path.join(__dirname, "views", "new-book.html"));
    return;
  }

  if (req.method === "POST" && urlPath === "/books") {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk.toString();
    });
    req.on("end", () => {
      const formData = new URLSearchParams(body);
      const title = formData.get("title");
      const author = formData.get("author");
      console.log("POST /books:", { title, author });
      if (title && author) {
        books.push({ title, author });
      }
      res.writeHead(302, { Location: "/books" });
      res.end();
    });
    return;
  }

  if (req.method === "GET" && urlPath === "/books") {
    renderBooksList(res);
    return;
  }

  const staticPath = publicFilePath(urlPath);
  if (staticPath) {
    sendFile(res, staticPath);
    return;
  }

  res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
  res.end("Welcome to My Node.js Server!");
});

server.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
