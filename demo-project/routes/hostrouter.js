const path = require('path');
const express = require('express');
const hostrouter = express.Router();
const hostcontroller = require("../controllers/hostcontroller");



hostrouter.get('/addhome',hostcontroller.getaddHome);
hostrouter.post('/addhome', hostcontroller.postaddHome);
hostrouter.get('/registeredhome', hostcontroller.getregisteredhome);
hostrouter.get("/edit-home/:homeId", hostcontroller.geteditHome);
hostrouter.post("/edit-home", hostcontroller.posteditHome);
hostrouter.post("/delete-home/:homeId", hostcontroller.postDeleteHome);


exports.hostrouter = hostrouter;
