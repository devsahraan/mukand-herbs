const express = require("express");
const app = express();
const bodyParser = require("body-parser");
const port = 5000;
const mainRouter = require("./Routers/MainRoutes");
const mongoose = require("mongoose");
require('dotenv').config()

app.use(bodyParser.json());

app.get("/", (req, res) => {
    res.send("Hello World!");
});

app.use(mainRouter);

const dbUrl = process.env.ConnectionDb;
mongoose.connect(dbUrl);

const db = mongoose.connection;

db.on("error" ,(err) =>{
    console.log("Error in DB connection: " + err);
})

db.once("open", () => {
    console.log("DB connected successfully");
})

db.on("disconnected" , () => {
    console.log("DB disconnected");
})


app.listen(port,() => {
    console.log("Server is running on port " + port);
})