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
app.post("/create-item", (req, res) => {
    console.log(req.body);
    res.json({test: "success"});
});
app.get("/", function (req, res){
    res.render(`xarid`);
});
const server = http.createServer(app);
let PORT = 3000;
server.listen(PORT, function(){
    console.log(`The server is running successfully! PORT: ${PORT}.`);
});