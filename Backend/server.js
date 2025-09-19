const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const postRoutes = require('./routes/posts');
const categoryRoutes = require('./routes/Categories')
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 8000;

//middleware

app.use(bodyParser.json());
app.use(cors());

//connect to db

mongoose.connect('mongodb://127.0.0.1:27017/blog')
.then(() => console.log('mongodb connected'))
.catch(err => console.log('db error',err));

//use routes
app.use('/api/posts', postRoutes);
app.use('/api/categories', categoryRoutes);

app.listen(PORT, () => console.log(`server running on port ${PORT}`))