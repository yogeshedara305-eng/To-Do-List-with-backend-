const mongose=require("mongoose")
const newschema=mongose.Schema({
    message:{
        type:String,
        require:true,
        unique:true
    }
},{
     timestamps: true
})
const usermodle=mongose.model("to_do_data",newschema)
module.exports={usermodle}