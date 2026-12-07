// Sends anyone who is not logged in back to the login page
function requireLogin(req, res, next) {
  if (req.session.loggedIn) {
    next();
  } else {
    res.redirect("/");
  }
}

module.exports = requireLogin;
