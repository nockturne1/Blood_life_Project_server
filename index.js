const express = require("express");
const cors = require("cors");
const { MongoClient, ObjectId, ServerApiVersion } = require("mongodb");

const app = express();
const port = process.env.PORT || 3000;

// middleware
app.use(cors());
app.use(express.json());

// mongodb uri
const uri =
  "mongodb+srv://bloodbank_db:XffofJUifUa53jnD@bloodbankdb.w6g0paa.mongodb.net/?appName=bloodbankdb";

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

let donorCollection;
let requestCollection;

// CONNECT DB ON SERVER START
async function connectDB() {
  await client.connect();
  const db = client.db("bloodbank");

  donorCollection = db.collection("donors");
  requestCollection = db.collection("requests");

  console.log("MongoDB Connected 🚀");
}

connectDB().catch(console.error);

app.get("/", (req, res) => {
  res.send("Blood Bank CRUD Server Running");
});


// =======================
// 🧑 DONOR CRUD
// =======================

// GET ALL DONORS
app.get("/api/donors", async (req, res) => {
  const result = await donorCollection.find().toArray();
  res.send(result);
});

// CREATE DONOR
app.post("/api/donors", async (req, res) => {
  const donor = req.body;
  const result = await donorCollection.insertOne(donor);
  res.send(result);
});

// UPDATE DONOR
app.put("/api/donors/:id", async (req, res) => {
  const id = req.params.id;
  const data = req.body;

  const result = await donorCollection.updateOne(
    { _id: new ObjectId(id) },
    { $set: data }
  );

  res.send(result);
});

// DELETE DONOR
app.delete("/api/donors/:id", async (req, res) => {
  const id = req.params.id;

  const result = await donorCollection.deleteOne({
    _id: new ObjectId(id),
  });

  res.send(result);
});


// =======================
// 🩸 BLOOD REQUEST CRUD
// =======================

// GET ALL REQUESTS
app.get("/api/requests", async (req, res) => {
  const result = await requestCollection.find().toArray();
  res.send(result);
});

// CREATE REQUEST
app.post("/api/requests", async (req, res) => {
  const request = req.body;
  request.status = "Pending";

  const result = await requestCollection.insertOne(request);
  res.send(result);
});

// UPDATE STATUS (Approve / Reject)
app.put("/api/requests/:id", async (req, res) => {
  const id = req.params.id;

  const result = await requestCollection.updateOne(
    { _id: new ObjectId(id) },
    { $set: req.body }
  );

  res.send(result);
});


// START SERVER
// app.listen(port, () => {
//   console.log("Server running on port", port);
// });