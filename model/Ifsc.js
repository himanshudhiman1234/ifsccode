const mongoose = require("mongoose")

const ifscSchema = new mongoose.Schema({
    code:{type:String,unique:true,required:true},
    bank:String,
    branch:String,
    address:String,
    city:String,
    state:String,
    updatedAt:String,
    updatedAt:{type:Date,default:Date.now()}
})

module.exports =mongoose.model("ifsc",ifscSchema)