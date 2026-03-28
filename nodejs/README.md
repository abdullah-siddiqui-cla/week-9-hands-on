## Exercise 1: Basic HTTP Server Listening on Connections

### Goal: Set up a basic server using Node’s HTTP core module and listen for incoming connections.

### Steps:

#### 1. Create the Server:

Use the http core module to create a server that listens on port 3000.
For each incoming request, log the request method and URL.

#### 2. Respond to Requests:

Respond with a simple message, e.g., "Welcome to My Node.js Server!" for every request.

## Exercise 2: Serve Static Files from a /public Folder

### Goal: Serve static files (e.g., CSS, images, JavaScript) from a /public directory using Node’s http module and fs module.

### Steps:

#### 1. Create a /public Folder:

Add some code files, such as an style.css, and script.js.

#### 2. Modify the Server:

Check the request URL, and if it starts with `/public`, serve the file from that folder.
Use the `fs` module to read the requested file and serve it in the response.

## Hints

#### 1. Import `fs` and `path` core modules as,

```
const fs = require('fs');
const path = require('path');
```

#### 2. Use the following code snippet to return a code file,

```
const filePath = path.join(__dirname, req.url);
fs.readFile(filePath, (err, data) => {
  if (err) {
    res.writeHead(404);
    res.end('File not found');
  } else {
    res.writeHead(200);
    res.end(data);
  }
});
```

## Exercise 3: Serve an HTML Form and Handle POST Request Using Core http Module

### Goal: Serve a form from a static HTML file located in the `views/` directory, accessible at `/books/new`, and handle form submissions at `POST /books`.

### Steps:

#### 1. Create the HTML Form

Place an HTML file (`new-book.html`) inside a `/views` folder with a simple form to capture book details (title and author).

#### 2. Create a GET route for `/books/new` that serves the form HTML file:

A sample html form,

```
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Add New Book</title>
</head>
<body>
  <h1>Add a New Book</h1>
  <form action="/books" method="POST">
    <label for="title">Book Title:</label>
    <input type="text" id="title" name="title" required>

    <label for="author">Author:</label>
    <input type="text" id="author" name="author" required>

    <button type="submit">Add Book</button>
  </form>
</body>
</html>
```

#### 3. Create a `POST` route for `/books` to handle form submissions and log the data.

Use the following code to parse the body of the POST request,

```
let body = "";
req.on("data", (chunk) => {
  body += chunk.toString();
});

req.on("end", () => {
  const formData = new URLSearchParams(body);
  const title = formData.get("title");
  const author = formData.get("author");

  // `title` and `author` contains the input given my user in the form.

  // Write your code here for this task
});
```

### Folder Structure

```
views/
└── new-book.html
.
.
.
```

## Exercise 4: Render a List of Books Using EJS

### Goal: Use EJS to render a list of books on the route GET `/books`, displaying them in an unordered list in the `views/books.ejs` file.

### Steps:

#### 1. Create EJS Template `views/books.ejs` with the following content,

```
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Book List</title>
</head>
<body>
  <h1>Book List</h1>
  <ul>
    <% books.forEach(book => { %>
      <li><strong><%= book.title %></strong> by <%= book.author %></li>
    <% }); %>
  </ul>
</body>
</html>
```

#### 2. Render the `books.ejs` on `GET /books` in `index.js` file

- Define a simple array of books (with properties like title and author).
- Render the books.ejs file, passing the book list as data to display each book title in an unordered list.

### Folder structure

```
views/
└── books.ejs
└── new-book.html
```

### Hint

```
// Sample book data
const books = [
  { title: "To Kill a Mockingbird", author: "Harper Lee" },
  { title: "1984", author: "George Orwell" },
  { title: "Moby Dick", author: "Herman Melville" },
];

const server = http.createServer((req, res) => {
  ...

  if (req.method === "GET" && req.url === "/books") {
    // Render the books.ejs template using `path` and `fs.readFile`.
  }

  ...
});

server.listen(6001, () => {
  console.log("Server is listening on port 6001");
});

```
