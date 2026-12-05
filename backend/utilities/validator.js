const validdata=(req)=>{
        if(!(typeof req.body.text=="string")){
            throw new Error("text is not string")
        }
    }
module.exports={validdata}




