const express = require('express');
const multer = require('multer');
const connectDB = require('./db/db');
const PostModel = require('./models/post.model');
const uploadFile = require('./services/storage.services');
const cors = require('cors');

const app = express();
app.use(cors());


connectDB();

app.use(express.json());

const upload = multer({storage: multer.memoryStorage()});

app.get('/', (req, res) => {
  res.send('Hello, World!');
});

app.post("/create-post", upload.single('image'), async (req, res) => {

    const upload = await uploadFile(req.file.buffer);    

    const post = await PostModel.create({
        caption: req.body.caption,
        image: upload.url
    });

    res.status(201).json({
        message: "Post created successfully",
        post
    })
});

app.get("/posts", async (req, res) => {
    const posts = await PostModel.find();
    res.status(200).json({ posts });
});


module.exports = app;