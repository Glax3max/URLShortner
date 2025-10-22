const express = require("express");
const app = express();
const mongoose = require("mongoose");
const urlRoutes = require("./routes/urls");
mongoose.connect("mongodb://127.0.0.1:27017/myShortUrl?").then(()=>{
    console.log("Connected to DB sucessfully");
})

app.set("view engine","ejs")
app.use(express.json());
// Routes
app.get("",(req,res)=>{
    res.end("Home")
})

app.use("/url",urlRoutes);

app.listen(8000,()=> {
    console.log("Server is running on 8000 port")
})