const express =require('express')  // import express
const app=express()  // create an express app
const port=3000     //set the port

// importing mongoose
const mongoose =require('mongoose')
// importing cors
const cors =require('cors');

//connecting mongodb
mongoose.connect('mongodb://localhost:27017/mernDB').then(()=>{
    console.log('connected to MongoDB');
}).catch((err)=>{
    console.log('Error connecting to MongoDB:', err);
})

app.use(express.json());
app.use(cors());

// creating schema
const productSchema = new mongoose.Schema({
    name: String,
    description: String,
    price: Number
})


// creating a model
const Products = mongoose.model('products',productSchema);

// creating a product
app.post('/products',(req,res)=>{
    const product = new Products({
        name:req.body.name,
        description:req.body.description,
        price:req.body.price
    })
    product.save()  //saves value in mongoDB
    res.send(product)
})

// display product from DB

app.get('/products',async(req,res)=>{
    const products=await Products.find();
    res.send(products);
})
app.listen(port,()=>{
    console.log(`Server is Running on port :${port}`)
})
