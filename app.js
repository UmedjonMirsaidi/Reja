console.log("Starting Web Server");
const express = require("express");
const app = express();
const http = require("http");
const fs = require("fs");
let user;
fs.readFile("database/user.json", "utf8", (err, data) => {
    if(err){
        console.log("ERROR", err);
    }
    else {
        user=JSON.parse(data);
    }
})

//MongoDB calling
const db = require("./server").db();
const mongodb = require ("mongodb");
module.exports = app;
// 1 Intro
app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({extended: true}));

// 2 Session

// 3 Views code
app.set("views", "views");
app.set("view engine", "ejs");

// 4 Routing Code
app.post("/create-item", (req, res) => {
  const new_reja = req.body.reja;
  db.collection("plans")
    .insertOne({ reja: new_reja })
    .then((data) => {
      res.json({ _id: data.insertedId, reja: new_reja });
    })
    .catch((err) => {
      console.log("Error", err);
      res.status(500).json({ error: "something went wrong" });
    });
});

app.post("/delete-me", (req, res) => {
    const id = req.body.id;
    db.collection("plans")
      .deleteOne({_id: new mongodb.ObjectId(id)})
      .then(()=>{
        res.json({ state: "success" })
      })
      .catch((err)=>{
        console.log("ERROR", err);
        res.status(500).json({ state: "error"})
      })
})

// app.post("/delete-me", (req, res) => {
//   const id = req.body.id;
//   db.collection("plans")
//     .deleteOne({ _id: new ObjectId(id) })
//     .then(() => {
//       res.json({ state: "success" });
//     })
//     .catch((err) => {
//       console.log("Error", err);
//       res.status(500).json({ state: "error" });
//     });
// });

app.get("/", function (req, res) {
    console.log("user entered /");
    db.collection("plans")
        .find()
        .toArray()
        .then(data => {
            console.log(data);
            res.render("reja", {items: data});
        })
        .catch(err => {
            console.log(err);
            res.end("Something went wrong");
        });
});
app.get("/author", (req, res) => {
    console.log("user entered /author");
    res.render("author", {user: user});
});


//"mongodb+srv://umidjonmirsaidov93_db_user:Vatanparvar42@cluster0.mg0scuw.mongodb.net/Reja";
