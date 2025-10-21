import express from "express";
import connectDB from "./db.js";
import Item from "./models/Item.js";

connectDB();


const app=express();
const PORT=3000;


//middleware to log
app.use((req,res,next)=>{
    console.log(`${req.method} ${req.url}`)
    next();
})

// middleware to parse JSON request bodies

app.use(express.json());

//Basic routes
app.get("/", (req, res) => {
    res.send("Inventory API is Running")
  });

  
app.get("/health", (req, res) => {
  res.json({ status: "Server is healthy" });
  });

  // POST /items → Add a new item
app.post("/items", async (req, res) => {
    try {
      const newItem = new Item(req.body);
      const savedItem = await newItem.save();
      res.status(201).json(savedItem);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  });
  
  // GET /items → List all items
  app.get("/items", async (req, res) => {
    try {
      const items = await Item.find();
      res.json(items);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });

  //Error hadlerr
app.use((req,res)=>{
    res.status(404).json({error:"Route not found"})
})


app.listen(PORT, ()=>{console.log(`Server running on port ${PORT}`)});

  
  