const mongoos=require("mongoose")
const connections=async()=>{
    await mongoos.connect("mongodb://yogeshedara305_db_user:edarayogesh@ac-x6xszbo-shard-00-00.rh2xrxa.mongodb.net:27017,ac-x6xszbo-shard-00-01.rh2xrxa.mongodb.net:27017,ac-x6xszbo-shard-00-02.rh2xrxa.mongodb.net:27017/For-the-to-do-list?ssl=true&replicaSet=atlas-ub9f7t-shard-0&authSource=admin")
}
module.exports = { connections};