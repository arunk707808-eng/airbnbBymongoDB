const path = require('path');
const {Home} = require('../models/home');
const { Favourites } = require('../models/favourites');
const { error } = require('console');

exports.gethome =  (req, res, next) => {
 Home.fetchAll().then(registeredHome=>{
  res.render('store/home', {
  registeredHome: registeredHome,
  pageTitle: 'home page',
  currentPage: "home",
  });
  });
}

exports.getFavouritesList =  (req, res, next) => {
  Favourites.getFavourites().then(Favourites=>{
    Favourites = Favourites.map(fav => fav.homeId);
   Home.fetchAll().then(registeredHome=>{
     const favouriteHomes = registeredHome.filter(home=>Favourites.includes(home._id.toString()));
      res.render("store/favourite-List", {
        favouriteHomes: favouriteHomes,
        pageTitle: "Favourites-List",
        currentPage: "favourites Page",
    })
  })
 
 })
}

exports.postaddFavourites =  (req, res, next) => {
  const homeId = req.body.id;
  const fav = new Favourites(homeId);
  fav.addFavourites().then(result=>{
    console.log("added to favourite:", result);
  }).catch(err=>{
    console.log("error while marking favourite:", err);
  }).finally(()=>{
    res.redirect("/favourites");
  })
}
exports.postDeleteFavourites= (req, res, next)=>{
  const homeId = req.params.homeId;
  const fav = new Favourites(homeId);
  fav.deleteFavouritesById(homeId).then(result=>{
    console.log("home Deleted: ", result);
  }).catch(err=>{
    console.log("Deleting error: ", err);
  }).finally(()=>{
    res.redirect("/favourites");
  })
  
  }


exports.gethomeDetail = (req, res, next)=>{
  const homeId = req.params.homeId;
  Home.findById(homeId).then(home=>{
    console.log("home");
    if(!home){
      console.log("home not found");
      res.redirect('/');
    }
    else{
      res.render('store/home-detail',{
        home: home,
        pageTitle: "home detail page",
        currentPage:"home",
      });
    }
  })
}
