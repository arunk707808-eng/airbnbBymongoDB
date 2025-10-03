const path = require('path');
const {Home} = require("../models/home"); 
const { error } = require('console');


exports.getaddHome = (req, res, next)=>{
  console.log(`hostrouter chal rha hai`);
    res.render('host/edit-home', {
      pageTitle: 'add home to airbnb',
      currentPage: 'home',
      editing: false,
    });
  
};
exports.geteditHome = (req, res, next)=>{
  const homeId = req.params.homeId;
  const editing = req.query.editing==="true";
  console.log(homeId, editing);
   Home.findById(homeId).then(home=>{
    console.log("home");
  
    if(!home){
      res.redirect('/registeredhome');
    }
    else{
      res.render('host/edit-home', {
      pageTitle: 'Edit Home',
      editing: editing,
      currentPage: 'home',
      homeId: homeId,
      home: home,
    });
  }
    })
    
  
};

exports.postaddHome = (req, res, next)=>{
  console.log(req.body);
  const {houseName, price, location, rating, image  } = req.body;
  const home = new Home(houseName, price, location, rating, image);
  home.save().then(()=>{
    console.log("Home Saved succcessfully")
  });
 
    res.render('host/home-added', {
    pageTitle: 'home added succcessfully'});
    
  
};

exports.posteditHome = (req, res, next)=>{
  console.log(req.body);
  const {id, houseName, price, location, rating, image  } = req.body;
  const home = new Home(houseName, price, location, rating, image, id);
  
  home.save().then(()=>{
  console.log("edited succcessfully");
});
  res.redirect("/registeredhome");
  
  }
  
  exports.postDeleteHome = (req, res, next)=>{
  const homeId = req.params.homeId;
  console.log(homeId);
  Home.deleteById(homeId).then(result=>{
    console.log("Home Deleted succcessfully:", result);
  })
  res.redirect("/registeredhome");
  
  }


exports.getregisteredhome = (req, res, next)=>{
  Home.fetchAll().then(registeredHome=>{
    res.render('store/registeredhome', {
      registeredHome : registeredHome,
      pageTitle: 'registeredhome page',
      currentPage: 'registeredhome'
    });
  });
};