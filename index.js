// server file
const express=require('express');
const app=new express();
const PORT=3000;
app.use(express.json());
require('./connection')
const productData=require('./model/productData')
//api to read data
app.get('/products',async(req,res)=>{
    const data=await productData.find();
    res.send(data);
});
//ai for creating a new document
app.post('/newproduct',(req,res)=>{
      var item=req.body;
      const data=new productData(item)
      const savedItem=data.save();
      res.send("Post Successfull")

});
// server in listening mode
app.listen(PORT,()=>{
    console.log(`server is listening at PORT`,PORT)
})