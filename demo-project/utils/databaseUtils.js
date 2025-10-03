const mongo = require('mongodb');

const MongoClient = mongo.MongoClient;

const MONGO_URL ="mongodb+srv://arunk707808:arun%406398@yogeshkumar.mqovdzv.mongodb.net/?retryWrites=true&w=majority&appName=yogeshkumar"

let _db
const mongoConnect = (callback)=>{
MongoClient.connect(MONGO_URL).then(client=>{
console.log("connected to MongoDB")
  callback();
  _db = client.db('airbnb');
}).catch(err=>{
  console.log("Error while Connecting To MongoDB:", err);
});
}

const getDB = () =>{
  if(!_db){
    throw new error("Mongo not connected");
    }
    return _db;
}

exports.mongoConnect = mongoConnect;
exports.getDB = getDB;

