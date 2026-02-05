const express=require("express")

const app=express()

app.use(express.json())
const notes=[]

app.post("/api/note",(req,res)=>{
    notes.push(req.body)
    res.status(201).json({
        message:"note created successfully.",
        notes
    })
})

app.get("/api/note",(req,res)=>{
    res.status(200).json({
        notes:notes
    })
})

app.delete("/api/note/:id",(req,res)=>{
    delete notes[req.params.id]
    res.status(200).json({
        message:"note deleted successfully.",
    })
})

app.patch("/api/note/:id",(req,res)=>{
    notes[req.params.id].description=req.body.description
    res.status(200).json({
        message:"note updated successfully.",
    })
})

module.exports=app