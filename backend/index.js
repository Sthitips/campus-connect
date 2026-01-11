const express= require("express");//like #include, brings express libraries

const app=express()//created express server object

app.get('/', (req,res) => {
    res.send("Campus Connect Backend Running");
});

app.get('/health', (req,res)=>{
    res.json({"status":"OK"});
});

app.listen(3000, ()=>{
    console.log("Server running on port 3000");
});