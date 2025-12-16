const express=require("express")

const app=express()

app.use("/test",(req,res)=>{
    res.send("test")
})
app.use("/hello",(req,res)=>{
    res.send("Hello ")
})



const PORT=777

app.listen(PORT,()=>{
    console.log(`App listening on ${PORT}....`)
})