const express =require('express')  // import express
const app=express()  // create an express app
const port=3000     //set the port

const details =[
    {
        "name":"Ram",
        "age":21,
        "dept":"ECE",
        "Roll_no":153

    }
]

app.get('/details',(req,res)=>{
    res.json(details)
})


//get request
app.get('/',(req,res)=>{
    res.send('Hello from Get request')
})

//post request
app.post('/',(req,res)=>{
    res.send('Hello from post request')
})

//post request
app.put('/',(req,res)=>{
    res.send('Hello from put request')
})

//post request
app.delete('/',(req,res)=>{
    res.send('Hello from delete request')
})

//listen in port
app.listen(port,()=>{
    console.log(`Server is Running on port :${port}`)
})