📚 Book Management API
A simple REST API to manage books, built with Node.js and Express.
This API supports CRUD operations: Create, Read, Update, and Delete books.
Data is stored in a local books.json file.

📂 Folder Structure
book-api/
├── data/books.json
├── services/bookService.js
├── server.js
├── package.json
├── package-lock.json
└── README.md

📦 Installation
Clone or download the project folder.

Open a terminal and navigate to the project folder:

bash
Copy code
cd book-api
Install dependencies:

nginx
Copy code
npm install
Start the server with:

sql
Copy code
npm start
The server will run on:

arduino
Copy code
http://localhost:3000
📌 API Endpoints
GET /
Returns a welcome message.

Response:

json
Copy code
{ "message": "Welcome to Book Management API" }
GET /books
Fetches all books.

Example Response:

json
Copy code
[
  {
    "id": 1699867200000,
    "title": "The Alchemist",
    "author": "Paulo Coelho"
  }
]
GET /books/:id
Fetches a single book by ID.

Example Response:

json
Copy code
{
  "id": 1699867200000,
  "title": "The Alchemist",
  "author": "Paulo Coelho"
}
POST /books
Adds a new book.

Request Body:

json
Copy code
{
  "title": "Book Title",
  "author": "Author Name"
}
Example Response:

json
Copy code
{
  "id": 1699867200000,
  "title": "Book Title",
  "author": "Author Name"
}
PUT /books/:id
Updates a book's details.

Request Body:

json
Copy code
{
  "title": "Updated Title"
}
Example Response:

json
Copy code
{ "message": "Book updated" }
DELETE /books/:id
Deletes a book by ID.

Example Response:

json
Copy code
{ "message": "Book deleted" }
🧪 Testing
You can test this API using:

Postman

curl in the terminal

Example curl command:

bash
Copy code
curl -X GET http://localhost:3000/books
🛠 Technologies Used
Node.js

Express.js

Nodemon

JavaScript (ES6+)