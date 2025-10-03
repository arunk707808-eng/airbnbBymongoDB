const path = require('path');
const express = require('express');
const userrouter = express.Router();
const storecontroller = require('../controllers/storecontroller');

userrouter.get('/', storecontroller.gethome);
userrouter.get("/home/:homeId", storecontroller.gethomeDetail);
userrouter.get("/favourites", storecontroller.getFavouritesList);
userrouter.post("/favourites", storecontroller.postaddFavourites);
userrouter.post("/favourites/delete/:homeId", storecontroller.postDeleteFavourites);


exports.userrouter = userrouter;