
const path = require('path');
const http = require('http');
const express = require('express');


const {hostrouter} = require("./routes/hostrouter");
const {userrouter} = require("./routes/userrouter");
const rootDir = require("./utils/pathUtils");
const {mongoConnect} = require('./utils/databaseUtils');

const app = express();

// ejs ka setup
app.set('view engine', 'ejs');
app.set('views', path.join(rootDir, 'views'));

// css ke liye public folder ka setup
app.use(express.static(path.join(rootDir, 'public')));

// data ko store kane ke  liye 
app.use(express.urlencoded({ extended: true }));
 app.use(express.json()); //data ko padane ke kiye

app.use('/', (req, res, next) =>{
  console.log(`${req.method} request ayi:${req.url}`);
  next();
});
app.use(userrouter);
app.use(hostrouter);

app.use((req, res)=>{
    res.status(404).render('404', {pageTitle: 'page not found'});
});
const port = 3001;
 mongoConnect(()=>{
app.listen(port, () =>{
  console.log(`server running at http://localhost:${port}/`);
});
 })
