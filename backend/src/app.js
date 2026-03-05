const express = require('express');
const postModel = require('./models/post.model');
const multer = require('multer');       //multer is a middleware which is used to handle multipart/form-data which is used for uploading files
const uploadFile = require('./services/storage.service');
const cors = require('cors');

const app = express();
app.use(cors());                //this middleware is used to enable CORS (Cross-Origin Resource Sharing) which allows the frontend to make requests to the backend from a different origin
app.use(express.json());        //this middleware read data in raw format

const upload = multer({ storage: multer.memoryStorage() });

app.post('/create-post', upload.single("image"), async (req, res) => {
    console.log(req.body);
    console.log(req.file);

    const result = await uploadFile(req.file.buffer);
    console.log(result);

    const post = await postModel.create({
        image: result.url,
        caption: req.body.caption
    })

    return res.status(201).json({
        message: "Post created successfully",
        post
    })
})

app.get('/posts', async (req, res) => {
    const posts = await postModel.find();
    return res.status(200).json({
        message: "posts fetched successfully",
        posts:posts
    })

})

app.delete('/delete-post/:id', async (req,res) =>{
    const id = req.params.id;
    await postModel.findByIdAndDelete(id)
    return res.status(200).json({
        message:"post is deleted successfully"
    })
})


module.exports = app;