const fs = require("fs");
const path = require("path");
const rootDir = require("../utils/pathUtils");
const favouritesdataPath = path.join(rootDir, "data", "favourites.json");
const {getDB} = require("../utils/databaseUtils");

exports.Favourites = class Favourites{
  constructor(homeId){
    this.homeId = homeId;
  }

   addFavourites(){
    const db = getDB();
    return db.collection("favourites").insertOne(this);
  } 
  
static getFavourites(){
 const db = getDB();
 return db.collection("favourites").find().toArray();
}
  deleteFavouritesById(homeId){
const db = getDB();
 return db.collection("favourites").deleteOne({homeId: homeId}); // String(homeId)== "homeId" ese bhi likh sakte hai.
 }
}