// Landing page, login and logout routes
const express = require('express');
const knex = require('../db');

const router = express.Router();

// render home page
router.get("/", (req, res) => {
  res.render("index", { loggedIn: req.session.loggedIn });
});

// login route
router.post("/login", (req, res) => {
  knex.select().from("users")
    .where("username", req.body.username)
    .andWhere("password", req.body.password)
    .then(users => {
      if (users.length === 0) {
        req.session.loggedIn = false;
        res.send("<script>alert('cannot log in'); window.location.href = '/';</script>");
      } else {
        req.session.loggedIn = true;
        res.redirect("/");
      }
    })
    .catch(err => {
      console.log(err);
      res.status(500).send("Database error: " + err.message);
    });
});

// logout route: end the session and go back to the login page
router.get("/logout", (req, res) => {
  req.session.destroy(err => {
    if (err) {
      console.log(err);
    }
    res.clearCookie("connect.sid");
    res.redirect("/");
  });
});

module.exports = router;
