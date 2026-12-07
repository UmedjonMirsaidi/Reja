const http = require("http");
const mongodb = require("mongodb");

let db;
const connectionString = "mongodb+srv://umidjonmirsaidov93_db_user:Vatanparvar42@cluster0.mg0scuw.mongodb.net/Reja";

mongodb.MongoClient.connect(connectionString, {
    useNewUrlParser: true,
    useUnifiedTopology: true
}, (err, client)=> {
    if (err) console.log("ERROR on Connection MongoDB", err.message);
    else {
        console.log("MongoDb connection succeed");
        module.exports = client
        const app = require ("./app");
        const server = http.createServer(app);
        let PORT = 3000;
        server.listen(PORT, function(){
            console.log(`The server is running successfully! PORT: ${PORT}, http://localhost:${PORT}`);
        });
        }
    })

