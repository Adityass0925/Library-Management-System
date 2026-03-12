# Library Management System API

This project is a **RESTful backend API** built to manage the basic operations of a university library. It allows administrators to maintain a digital catalog of books and perform common operations such as adding, viewing, updating, searching, and deleting book records.

The system stores book information including **Title, Author, ISBN, Genre, and Total Copies**, and ensures data integrity by validating inputs. Each book must have a **unique ISBN**, and the number of copies must be a **positive value**.

The application is built using **Node.js and Express.js** for handling server logic and HTTP requests, while **MongoDB with Mongoose** is used as the database to store book records. The backend follows standard **REST API principles**, using appropriate HTTP methods such as **POST, GET, PUT, and DELETE** for different operations.

The project also implements **async/await for asynchronous database operations**, proper **error handling**, and **dotenv for managing environment variables** such as database credentials.

Overall, this API provides a simple and scalable backend system for managing library book inventories.
