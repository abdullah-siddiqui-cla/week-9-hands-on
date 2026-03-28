import fs from "fs";
import path from "path";

// Task 3 — shape of a book in our reading list
interface Book {
  title: string;
  author: string;
  read: boolean;
}

// Task 2
function formatBookTitle(title: string, year: number): string {
  return `${title} (${year})`;
}

// Task 3
function listUnread(books: Book[]): Book[] {
  return books.filter((book) => !book.read);
}

// Task 1
const message: string = "Hello, TypeScript";
console.log(message);

console.log(formatBookTitle("Foundation", 1951));

const books: Book[] = [
  { title: "To Kill a Mockingbird", author: "Harper Lee", read: true },
  { title: "1984", author: "George Orwell", read: false },
  { title: "Moby Dick", author: "Herman Melville", read: false },
];

const unread = listUnread(books);
console.log("Unread (in-code list):", unread);

// Task 4 — JSON next to tsconfig; at runtime __dirname is dist/
const filePath = path.join(__dirname, "..", "books.json");
const raw = fs.readFileSync(filePath, "utf8");
const fromFile = JSON.parse(raw) as Book[];
console.log(`Loaded ${fromFile.length} book(s) from books.json:`);
fromFile.forEach((b) => console.log(`  - ${b.title} by ${b.author}`));
