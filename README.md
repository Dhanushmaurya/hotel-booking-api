# 🏨 Hotel Booking API

A simple backend project to manage hotel booking system using **Node.js, Express, and MySQL**.

---

## 🚀 Features

* User CRUD (Create, Read, Update, Delete)
* Room Management
* Booking System
* REST API

---

## 🛠️ Tech Stack

* Node.js
* Express.js
* MySQL

---

## ⚙️ Setup

### Install dependencies

```
npm install
```

### Run server

```
node server.js
```

Server runs on:
👉 http://localhost:3000

---

## 🗄️ Database Setup

```sql
CREATE DATABASE hotel_booking;
USE hotel_booking;

CREATE TABLE users(
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100),
    email VARCHAR(100),
    password VARCHAR(100)
);

CREATE TABLE rooms(
    id INT AUTO_INCREMENT PRIMARY KEY,
    room_number VARCHAR(50),
    type VARCHAR(50),
    price INT,
    status VARCHAR(50)
);

CREATE TABLE booking(
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    room_id INT,
    check_in DATE,
    check_out DATE,
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (room_id) REFERENCES rooms(id)
);
```

---

## 📦 API Endpoints

### Users

* POST /users
* GET /users
* GET /users/:id
* PUT /users/:id
* DELETE /users/:id

### Rooms

* POST /rooms
* GET /rooms
* GET /rooms/:id
* PUT /rooms/:id
* DELETE /rooms/:id

### Booking

* POST /booking
* GET /booking
* GET /booking/:id
* PUT /booking/:id
* DELETE /booking/:id

---

## 📬 Sample JSON

### User

```json
{
  "name": "Dhanush",
  "email": "dhanush@gmail.com",
  "password": "12345"
}
```

### Room

```json
{
  "room_number": "101",
  "type": "Deluxe",
  "price": 2000,
  "status": "available"
}
```

### Booking

```json
{
  "user_id": 1,
  "room_id": 1,
  "check_in": "2026-04-20",
  "check_out": "2026-04-25"
}
```

## 👨‍💻 Author

Dhanush Maurya
