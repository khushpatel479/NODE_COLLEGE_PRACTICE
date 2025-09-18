const mn = require("mongoose")
const hobby = new mn.Schema({
    uid:{
        type:Number
    },
    name1:{
        type:String
    },
    email:{
        type:String
    },
    password:{
        type:String
    },
    hobby:{
        type:[String]
    },
    gender:{
        type:String
    }
})

hobby.pre("save" , async function (next) 
{
    if(this.isNew)
    {
        let last = await this.constructor.findOne().sort({uid:-1})
        this.uid = last?last.uid+1:1
    }
    next()

})


exports.Hob = mn.model("hobby" , hobby)