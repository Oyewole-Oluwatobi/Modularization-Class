const express = require('express');
const app = express();
const port = 4444;
const ejs = require("ejs")
const mongoose = require("mongoose")

const dbURL = "mongodb+srv://Teefund:123584@cluster0.odnqpuf.mongodb.net/?appName=Cluster0";
const userRoute = require('./routes/user.route')

app.use(express.json());
app.use(express.urlencoded({ extended: true }))
app.set("view engine", "ejs")

app.get("/", (req, res) => {
    res.send("works fine")
})

app.use("/api", userRoute)








mongoose.connect(dbURL, { dbName: "user" })
.then( () => {
        console.log("DB connected");
    })
.catch((err) => {
    console.log(err);
})


app.listen(port, () => {
    console.log(`connected at port ${port}`);
})