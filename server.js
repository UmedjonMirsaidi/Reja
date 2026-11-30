console.log("Starting Web Server");
const express = require("express");
const app = express();
const http = require("http");

// 1 Intro
app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({extended: true}));

// 2 Session

// 3 Views code
app.set("views", "views");
app.set("view engine", "ejs");

// 4 Routing Code
app.get("/hello", function (req, res){
    res.end(`<h1 style="color: green">Hello World</h1>`)
});
app.get("/gift", function(req, res){
    res.end(`This is a gift page!`);
});
const server = http.createServer(app);
let PORT =3000;
server.listen(PORT, function(){
    console.log(`The server is running successfully! PORT: ${PORT}.`);
});