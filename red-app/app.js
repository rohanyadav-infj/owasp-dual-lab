const express = require("express");
const bodyParser = require("body-parser");
const session = require("express-session");

const dashboardRoutes = require("./routes/dashboard");
const authRoutes = require("./routes/auth");
const injectionRoutes = require("./routes/injection");
const ssrfRoutes = require("./routes/ssrf");
const loggingRoutes = require("./routes/logging");
const cryptoRoutes = require("./routes/crypto");


const app = express();

app.use(bodyParser.urlencoded({ extended: true }));

app.use(session({
  secret: "supersecret",
  resave: false,
  saveUninitialized: true
}));

app.set("view engine", "ejs");

app.use(express.static("public"));

app.use("/", dashboardRoutes);
app.use("/auth", authRoutes);
app.use("/injection", injectionRoutes);
app.use("/ssrf", ssrfRoutes);
app.use("/logging", loggingRoutes);
app.use("/crypto", cryptoRoutes);


app.listen(3000, () => {
  console.log("RED app running on http://localhost:3000");
});
