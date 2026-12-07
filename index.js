require('dotenv').config(); // Load environment variables from .env file

// let variables
let express = require('express');
let session = require('express-session');
let path = require('path');
let app = express();

// route files
let authRoutes = require('./routes/auth');
let countryRoutes = require('./routes/countries');

// app variables
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');
app.use(express.static(path.join(__dirname, "public")));

// const variables
const port = process.env.PORT || 3000;

// begin session
app.use(session({
    secret: process.env.SESSION_SECRET || "cougar_bytes_secret",
    resave: false,
    saveUninitialized: false
}));

// routes
app.use(authRoutes);
app.use(countryRoutes);

// app listener for starting the server
app.listen(port, () => console.log("The server is listening for a client."));
