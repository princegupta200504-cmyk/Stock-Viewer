
// require("dotenv").config();

// const express = require("express");
// const mongoose = require("mongoose");
// const cors = require("cors");
// const cookieParser = require("cookie-parser");
// const jwt = require("jsonwebtoken");

// const HoldingsModel = require('./model/HoldingsModel');
// const PositionsModel = require('./model/PositionModel');
// const OrdersModel = require('./model/OrdersModel');
// const UserModel = require("./model/UserModel");

// const PORT = process.env.PORT || 3002;
// const url = process.env.MONGO_URL;

// const app = express();

// // ✅ middleware
// app.use(express.json());
// app.use(cookieParser());

// app.use(cors({
//   origin: ["http://localhost:3000", "http://localhost:3003"],
//   credentials: true
// }));

// // ✅ DB connect
// mongoose.connect(url).then(() => {
//   console.log("Database connected");
// }).catch((err) => {
//   console.log("Db Error,", err);
// });

// // ==========================
// // EXISTING APIs
// // ==========================

// app.get('/allHoldings', async (req, res) => {
//   let allHoldings = await HoldingsModel.find({});
//   res.json(allHoldings);
// });

// app.get('/allPositions', async (req, res) => {
//   let allPositions = await PositionsModel.find({});
//   res.json(allPositions);
// });

// app.post('/newOrder', async (req, res) => {
//   let newOrder = new OrdersModel({
//     name: req.body.name,
//     qty: req.body.qty,
//     price: req.body.price,
//     mode: req.body.mode,
//   });

//   await newOrder.save();
//   res.send("Order saved");
// });

// // ==========================
// // SIGNUP
// // ==========================

// app.post('/user', async (req, res) => {
//   const { username, password } = req.body;

//   const user = await UserModel.create({
//     username,
//     password
//   });

//   res.status(201).json({
//     message: "user registered",
//     user
//   });
// });

// // ==========================
// // 🔐 LOGIN (JWT + COOKIE)
// // ==========================

// app.post('/login', async (req, res) => {
//   try {
//     const { username, password } = req.body;

//     // console.log("👉 REQ BODY:", req.body);

//     const user = await UserModel.findOne({ username });

//     // console.log("👉 USER FROM DB:", user);

//     // ❌ user nahi mila
//     if (!user) {
//       console.log("❌ User NOT FOUND");
//       return res.status(400).json({ message: "Invalid username or password ❌" });
//     }

//     // ❌ password match nahi
//     if (user.password !== password) {
//       console.log("❌ PASSWORD WRONG");
//       return res.status(400).json({ message: "Invalid username or password ❌" });
//     }

//     console.log("✅ LOGIN SUCCESS");

//     const token = jwt.sign(
//       { id: user._id, username: user.username },
//       process.env.JWT_SECRET,
//       { expiresIn: "1d" }
//     );

//     res.cookie("token", token, {
//       httpOnly: true,
//       sameSite: "lax",
//       secure: false
//     });

//     res.json({ message: "Login successful" });

//   } catch (err) {
//     console.log("❌ ERROR:", err);
//     res.status(500).json({ message: "Login error" });
//   }
// });

// // ==========================
// // 🔒 AUTH MIDDLEWARE
// // ==========================

// const auth = (req, res, next) => {
//   const token = req.cookies.token;

//   if (!token) {
//     return res.status(401).json({ message: "Not logged in" });
//   }

//   try {
//     const decoded = jwt.verify(token, process.env.JWT_SECRET);
//     req.user = decoded;
//     next();
//   } catch {
//     res.status(401).json({ message: "Invalid token" });
//   }
// };

// // ==========================
// // 🔐 PROTECTED ROUTE
// // ==========================

// app.get('/dashboard', auth, (req, res) => {
//   res.json({
//     message: "Welcome Dashboard",
//     user: req.user
//   });
// });

// // ==========================
// // 🚪 LOGOUT
// // ==========================

// app.get('/logout', (req, res) => {
//   res.clearCookie("token");
//   res.json({ message: "Logged out successfully" });
// });

// // ==========================

// app.listen(PORT, () => {
//   console.log(`app started on port ${PORT}`);
// });

require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const jwt = require("jsonwebtoken");

const HoldingsModel = require('./model/HoldingsModel');
const PositionsModel = require('./model/PositionModel');
const OrdersModel = require('./model/OrdersModel');
const UserModel = require("./model/UserModel");

const PORT = process.env.PORT || 3002;
const url = process.env.MONGO_URL;

const app = express();

// ==========================
// MIDDLEWARE
// ==========================
app.use(express.json());
app.use(cookieParser());

app.use(cors({
  origin: [
    "http://localhost:3000",
    "http://localhost:3003",
    "https://stock-viewer-2uhw.vercel.app",
    "https://stock-viewer-navy.vercel.app"
  ],
  credentials: true
}));

// ==========================
// 🟢 HEALTH CHECK (IMPORTANT FOR RENDEcdR)
// ==========================
app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});

// ==========================
// DB CONNECT (SAFE)
// ==========================
mongoose.connect(url)
  .then(() => console.log("Database connected"))
  .catch((err) => console.log("Db Error,", err));

// ==========================
// APIs
// ==========================

app.get('/allHoldings', async (req, res) => {
  const data = await HoldingsModel.find({});
  res.json(data);
});

app.get('/allPositions', async (req, res) => {
  const data = await PositionsModel.find({});
  res.json(data);
});

app.post('/newOrder', async (req, res) => {
  const newOrder = new OrdersModel(req.body);
  await newOrder.save();
  res.send("Order saved");
});

// ==========================
// SIGNUP
// ==========================
app.post('/user', async (req, res) => {
  const { username, password } = req.body;

  const user = await UserModel.create({ username, password });

  res.status(201).json({
    message: "user registered",
    user
  });
});

// ==========================
// LOGIN
// ==========================
app.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    const user = await UserModel.findOne({ username });

    if (!user) {
      return res.status(400).json({ message: "Invalid username or password" });
    }

    if (user.password !== password) {
      return res.status(400).json({ message: "Invalid username or password" });
    }

    const token = jwt.sign(
      { id: user._id, username: user.username },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.cookie("token", token, {
      httpOnly: true,
      sameSite: "lax",
      secure: false
    });

    res.json({ message: "Login successful" });

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Login error" });
  }
});

// ==========================
// AUTH MIDDLEWARE
// ==========================
const auth = (req, res, next) => {
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).json({ message: "Not logged in" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch {
    res.status(401).json({ message: "Invalid token" });
  }
};

// ==========================
// DASHBOARD PROTECTED
// ==========================
app.get('/dashboard', auth, (req, res) => {
  res.json({
    message: "Welcome Dashboard",
    user: req.user
  });
});

// ==========================
// LOGOUT
// ==========================
app.get('/logout', (req, res) => {
  res.clearCookie("token");
  res.json({ message: "Logged out successfully" });
});

// ==========================
// SERVER START
// ==========================
app.listen(PORT, () => {
  console.log(`app started on port ${PORT}`);
});