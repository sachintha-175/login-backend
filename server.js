const express = require("express");
const mysql = require('mysql');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    port: 3307,
    password: "",
    database: "signup"
})

app.post('/signup', (req,res) =>{

    console.log("Signup route hit");
    console.log("Body:", req.body);

    const sql = "INSERT INTO LOGIN(`name`,`email`,`password`) VALUES(?)";
    const values =[
        req.body.name,
        req.body.email,
        req.body.password
    ] 
    db.query(sql,[values],(err,data) =>{
        if(err){
            console.log("DATABASE ERROR:", err);
            return res.status(500).json(err);
        }
        return res.json(data);
    })
})

app.post('/login', (req,res) =>{

    console.log("Signup route hit");
    console.log("Body:", req.body);

    const sql = "SELECT * FROM login WHERE `email` = ? AND `password` = ?";
    db.query(sql,[req.body.email,req.body.password],(err,data) =>{
        if(err){
            console.log("DATABASE ERROR:", err);
            return res.status(500).json(err);
        }
        if(data.length>0){
            return res.json("Success");
        }else{
             return res.json("Fail");
        }
        
    })
})

app.listen(8081, () =>{
    console.log("listening");
})