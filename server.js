const express = require("express");
const mysql = require("mysql2");
const bodyparser = require("body-parser");

const app = express();
app.use(bodyparser.json());

const db = mysql.createConnection({
    host : "localhost",
    user : "root",
    password : "",
    database : "hotel_booking"
});

// mysql connect


db.connect(err => {
    if(err){
        console.error("db connection failed", err);
    }
    else{
        console.log("db connection successfully(hotel_booking)");
    }
});


//create user

app.post("/users", (req, res) => {
    const{name, email, password}= req.body;
    const sql = "INSERT INTO users(name, email, password) VALUES(?,?,?)";
    db.query(sql, [name, email, password], (err, result) => {
        if(err)return res.status(500).json ({error:err.message});
        res.status(201).json({id:result.insertId,name, email, password});
    });
});

//read all user

app.get("/users", (req, res) => {
    db.query("SELECT * FROM users", (err, result) => {
        if(err)return res.status(500).json ({error:err.message});
        res.json(result);
    });
});


//read one user

app.get("/users:id", (req, res) => {
    db.query("SELECT * FROM users WHERE id=?", [req.params.id], (err, result) => {
        if(err)return res.status(500).json ({error:err.message});
        if(result.length === 0)return res.status(404).json ({error:"users not found"});
        res.json(result[0]);
    });
});


//update user

app.put("/users/:id", (req, res) => {
    const{name, email, password}= req.body;
    const sql = "UPDATE users SET name=?, email=?, password=? WHERE id=?";
    db.query(sql, [name, email, password, req.params.id], (err, result) => {
        if(err)return res.status(500).json ({error:err.message});
        if(result.affectedRows === 0)return res.status(404).json ({error:"users not found"});
        res.json({id:req.params.id,name, email, password});
    });
});

//delete users

app.delete("/users/:id", (req, res) => {
    const sql = "DELETE FROM users WHERE id=?";
    db.query(sql, [req.params.id], (err, result) => {
        if(err)return res.status(500).json ({error:err.message});
        if(result.affectedRows === 0){
            return res.status(404).json ({error:"users not found"});
        }
        res.json({error:"users deleted successfully"});
    });
});


//     hotel rooms


// create hotel rooms users

app.post("/rooms", (req, res) => {
    const{room_number, type, price, status}= req.body;
    const sql = "INSERT INTO rooms(room_number, type, price, status) VALUES(?,?,?,?)";
    db.query(sql, [room_number, type, price, status], (err, result) => {
        if(err)return res.status(500).json ({error:err.message});
        res.status(201).json({id:result.insertId,room_number, type, price, status});
    });
});

//read hoteal rooms all users

app.get("/rooms", (req, res) => {
    db.query("SELECT * FROM rooms", (err, result) => {
        if(err)return res.status(500).json ({error:err.message});
        res.json(result);
    });
});


//read hotel rooms one users

app.get("/rooms:id", (req, res) => {
    db.query("SELECT * FROM rooms WHERE id=?", [req.params.id], (err, result) => {
        if(err)return res.status(500).json ({error:err.message});
        if(result.length === 0)return res.status(404).json ({error:"rooms not found"});
        res.json(result[0]);
    });
});


//update hotel rooms users

app.put("/rooms/:id", (req, res) => {
    const{room_number, type, price, status}= req.body;
    const sql = "UPDATE rooms SET room_number=?, type=?, price=?, status=? WHERE id=?";
    db.query(sql, [room_number, type, price, status, req.params.id], (err, result) => {
        if(err)return res.status(500).json ({error:err.message});
        if(result.affectedRows === 0)return res.status(404).json ({error:"rooms not found"});
        res.json({id:req.params.id,room_number, type, price, status});
    });
});

//delete hotel rooms users

app.delete("/rooms/:id", (req, res) => {
    const sql = "DELETE FROM rooms WHERE id=?";
    db.query(sql, [req.params.id], (err, result) => {
        if(err)return res.status(500).json ({error:err.message});
        if(result.affectedRows === 0){
            return res.status(404).json ({error:"rooms not found"});
        }
        res.json({error:"rooms deleted successfully"});
    });
});


//     Hotel Booking


//create hotal booking users

app.post("/booking", (req, res) => {
    const{user_id, room_id, check_in, check_out}= req.body;
    const sql = "INSERT INTO booking(user_id, room_id, check_in, check_out) VALUES(?,?,?,?)";
    db.query(sql, [user_id, room_id, check_in, check_out], (err, result) => {
        if(err)return res.status(500).json ({error:err.message});
        res.status(201).json({id:result.insertId,user_id, room_id, check_in, check_out});
    });
});

//read hotel booking all user

app.get("/booking", (req, res) => {
    db.query("SELECT * FROM booking", (err, result) => {
        if(err)return res.status(500).json ({error:err.message});
        res.json(result);
    });
});


//read hotel booking one user

app.get("/booking:id", (req, res) => {
    db.query("SELECT * FROM booking WHERE id=?", [req.params.id], (err, result) => {
        if(err)return res.status(500).json ({error:err.message});
        if(result.length === 0)return res.status(404).json ({error:"users not found"});
        res.json(result[0]);
    });
});


//update hotel booking user

app.put("/booking/:id", (req, res) => {
    const{user_id, room_id, check_in, check_out}= req.body;
    const sql = "UPDATE booking SET user_id=?, room_id=?, check_in=?, check_out=? WHERE id=?";
    db.query(sql, [user_id, room_id, check_in, check_out, req.params.id], (err, result) => {
        if(err)return res.status(500).json ({error:err.message});
        if(result.affectedRows === 0)return res.status(404).json ({error:"users not found"});
        res.json({id:req.params.id,user_id, room_id, check_in, check_out});
    });
});

//delete hotel booking users

app.delete("/booking/:id", (req, res) => {
    const sql = "DELETE FROM booking WHERE id=?";
    db.query(sql, [req.params.id], (err, result) => {
        if(err)return res.status(500).json ({error:err.message});
        if(result.affectedRows === 0){
            return res.status(404).json ({error:"booking not found"});
        }
        res.json({message:"booking deleted successfully"});
    });
});

//server run

app.listen(3000, () => {
    console.log("server running on http://localhost:3000");
});