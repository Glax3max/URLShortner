const mongoose = require("mongoose")

const urlSchema = new mongoose.Schema({
    redirectUrl:{
        type:String,
        unique:true,
        required:true
    },
    shortUrl:{
        type:String,
        required:true,
    },
    visitHistory:[ {
        timeStamp:{
            type: Number
        }
    }
    ]
},{
    timestamps:true
})

const urls119 = mongoose.model("url119s",urlSchema)
module.exports = urls119;