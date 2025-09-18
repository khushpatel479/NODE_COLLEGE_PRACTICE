const express = require("express")
const mn = require("mongoose")
const app = express()
const cors = require("cors")
app.use(cors())
app.use(express.json())

const hb = require("./routes/hobby_routes")
app.use("/hob" , hb)

mn.connect("mongodb://localhost:27017/" , {dbName:"test3"}).then(()=>
{
    console.log("connected")
})

app.listen(8090,()=>
{
    console.log("listening at : " , 8090)
})

