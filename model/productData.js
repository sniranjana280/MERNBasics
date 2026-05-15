const mongoose=require('mongoose');
const productSchema=mongoose.Schema({
    pid:String,
    pname:String,
    rating:Number
}
);
const productData=mongoose.model('product',productSchema)
module.exports=productData;