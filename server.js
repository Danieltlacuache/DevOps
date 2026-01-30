const express = require("express");
const app = express();

app.get("/",function(req,res){
    return res.send("NodeJS");
});

app.listen(3000,function(){
    console.log("Servidor corriendo");
})  