const mongoose=require('mongoose');
mongoose.connect('mongodb://new-user012:achu101xxxxxx@ac-ek2krx3-shard-00-00.udqrhr7.mongodb.net:27017,ac-ek2krx3-shard-00-01.udqrhr7.mongodb.net:27017,ac-ek2krx3-shard-00-02.udqrhr7.mongodb.net:27017/productDB?ssl=true&replicaSet=atlas-zfuba0-shard-0&authSource=admin&appName=Cluster0')
.then((res)=>{
    console.log("DB connected ")
})
.catch((res)=>{
    console.log("DB not connected")
})