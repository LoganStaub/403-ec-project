require('dotenv').config(); // Load environment variables from .env file

// let variables
let express = require('express');
let session = require('express-session');
let path = require('path');
let multer = require('multer');
let app = express();

// app variables
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');
app.use(express.static(path.join(__dirname, "public")));

// const variables
const port = process.env.PORT || 3000;
const knex = require('knex')({
  client: 'pg',
  connection: {
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT || 5432,
    ssl: { rejectUnauthorized: false }   // <-- the key addition for Neon
  }
});

// Connection check
knex.raw('SELECT NOW()')
  .then(result => console.log('Connected to Neon:', result.rows[0]))
  .catch(err => console.error('DB connection failed:', err.message));

// begin session
app.use(session({
    secret: process.env.SESSION_SECRET || "cougar_bytes_secret",
    resave: false,
    saveUninitialized: false
}));

// login function
function requireLogin(req, res, next) {
  if (req.session.loggedIn) {
    next();
  } else {
    res.redirect("/");
  }
}

// render home page
app.get("/", (req, res) => {
  console.log(req.hostname);
  console.log(req.url);
  res.render("index", { loggedIn: req.session.loggedIn });
});

// render countries page
app.get("/countries", requireLogin, (req, res) => {
  knex.select("country_id", "country_name", "popular_site", "capital", "population", "visited").from("country")
    .then(country => {
      res.render("countries", { country: country });
    })
    .catch(err => {
      console.log(err);
      res.status(500).send("Database error: " + err.message);
    });
});

// render edit page
app.get("/editCountry/:id", requireLogin, (req, res) => {
  knex.select("country_id", "country_name", "popular_site", "capital", "population", "visited").from("country")
    .where("country_id", req.params.id)
    .first()
    .then(country => {
      // no matching record, go back to the list instead of crashing
      if (!country) {
        return res.redirect("/countries");
      }
      // "edit" is the name of the ejs file
      res.render("edit", { country: country });
    })
    .catch(err => {
      console.log(err);
      res.status(500).send("Database error: " + err.message);
    });
});

// login route
app.post("/login", (req, res) => {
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

// post edits
app.post("/editCountry/:id", requireLogin, (req, res) => {
  knex.update({
    country_name: req.body.country_name,
    popular_site: req.body.popular_site,
    capital: req.body.capital,
    population: req.body.population,
    visited: req.body.visited || null // visited may be null
  }).from("country")
    .where("country_id", req.params.id)
    .then(() => {
      res.redirect("/countries");
    })
    .catch(err => {
      console.log(err);
      res.status(500).send("Database error: " + err.message);
    });
});

// app listener for starting the server
app.listen(port, () => console.log("The server is listening for a client."));
