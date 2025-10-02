
const express = require('express');

const requestHandler = require ('./user');

const app = express();
app.get("/",(req,res,next) => {
  console.log("Came in first middleware",req.url, req.method, );
 // res.send("<p>Came from first middleware</p>")
  next();
});

app.post("/submit-details",(req,res,next)=> {
  console.log("came in second middleware", req.url, req.method);
  res.send("<p>Welcome to Node js day 9</p>")
});

app.use("/",(req,res,next) => {
  console.log("Came in another middleware",req.url, req.method, );
  res.send("<p>Came from another middleware</p>")
  next();
});





const PORT = 3002;
app.listen(PORT,()=>{
  console.log(`Server running on address http://localhost:${PORT}`);

});