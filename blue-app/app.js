require("dotenv").config();

const express = require("express");
const session = require("express-session");
const helmet = require("helmet");

const authRoutes = require("./routes/auth");
const cryptoRoutes = require("./routes/crypto");
const ssrfRoutes = require("./routes/ssrf");
const dashboardRoutes = require("./routes/dashboard");

const app = express();   // 👈 create app FIRST

app.set("view engine", "ejs");  // 👈 then configure it

app.use(helmet());
app.use(express.urlencoded({ extended: false }));

app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true
  }
}));

app.use("/", dashboardRoutes);
app.use("/auth", authRoutes);
app.use("/crypto", cryptoRoutes);
app.use("/ssrf", ssrfRoutes);

app.listen(4000, () => {
  console.log("BLUE app running on http://localhost:4000");
});
