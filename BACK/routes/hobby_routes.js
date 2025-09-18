const express = require("express")
const hb = express.Router()
const {Hob} = require("../models/hobbies._model")
const fs = require("fs")
hb.post("/ins" , async(req,res)=>
{
    const{name1 , email , password , hobby , gender} = req.body
    const yh = await Hob.create({name1:name1,email:email,password:password,hobby:hobby,gender:gender})
    res.send(yh)
    let dt = new Date()
    fs.appendFileSync("users.txt",`${name1} , ${email} , ${password}, ${dt.getDate()}`)
})

hb.get("/dis" , async(req,res)=>
{
    const yh = await Hob.find()
    res.send(yh)
})

hb.put("/upd" , async(req,res)=>
{
        const{_id,name1 , email , password , hobby , gender} = req.body
        let yh = {}
        if(_id) yh._id = _id
        if(name1) yh.name1 = name1
        if(email) yh.email = email
        if(password) yh.password = password
        if(hobby) yh.hobby = hobby
        if(gender) yh.gender = gender
        const hp = await Hob.findOneAndUpdate({_id:_id} , yh , {new:true})
        res.send(hp)
})

hb.delete("/del" , async(req,res)=>
{
    const{_id} = req.body
    const yh = await Hob.deleteOne({_id:_id})
    res.send(yh)
})

module.exports = hb
