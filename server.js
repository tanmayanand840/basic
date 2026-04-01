const express = require("express");
const app = express();
const path = require("path");
const MongoClient = require("mongodb").MongoClient;

const PORT = Number(process.env.PORT) || 5051;
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

const MONGO_URL = "mongodb://admin:qwerty@localhost:27017";
const client = new MongoClient(MONGO_URL);

//GET all users
app.get("/getUsers", async (req, res) => {
  await client.connect(MONGO_URL);
  console.log("Connected successfully to server");

  const db = client.db("apnacollege-db");
  const data = await db.collection("users").find({}).toArray();

  client.close();
  res.send(data);
});

//POST new user
app.post("/addUser", async (req, res) => {
  const userObj = req.body;
  console.log(req.body);
  await client.connect(MONGO_URL);
  console.log("Connected successfully to server");

  const db = client.db("apnacollege-db");
  const data = await db.collection("users").insertOne(userObj);
  console.log(data);
  console.log("data inserted in DB");
  client.close();
});

const server = app.listen(PORT, () => {
  console.log(`server running on port ${PORT}`);
});

server.on("error", (err) => {
  if (err.code === "EADDRINUSE") {
    console.error(
      `Port ${PORT} is already in use. Stop the existing process or run with a different port using: set PORT=5051; npm run dev`,
    );
    process.exit(1);
  }

  throw err;
});
