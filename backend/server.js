const express = require("express");
const session = require("express-session");
const passport = require("passport");
const SteamStrategy = require("passport-steam").Strategy;
const cors = require("cors");
require("dotenv").config();

const app = express();

// Middleware
app.use(cors({
  origin: "http://localhost:3000",
  credentials: true,
}));
app.use(session({
  secret: "your-secret",
  resave: false,
  saveUninitialized: true,
}));
app.use(passport.initialize());
app.use(passport.session());

// Passport config
passport.serializeUser((user, done) => done(null, user));
passport.deserializeUser((obj, done) => done(null, obj));

passport.use(new SteamStrategy({
    returnURL: "http://localhost:5000/auth/steam/return",
    realm: "http://localhost:5000/",
    apiKey: process.env.STEAM_API_KEY
  },
  function(identifier, profile, done) {
    return done(null, profile);
  }
));

// Routes
app.get("/auth/steam", passport.authenticate("steam"));

app.get("/auth/steam/return",
  passport.authenticate("steam", { failureRedirect: "/" }),
  (req, res) => {
    res.redirect("http://localhost:3000/dashboard");
  }
);

app.listen(5000, () => console.log("✅ Backend running at http://localhost:5000"));
