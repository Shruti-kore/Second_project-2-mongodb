const mongoose = require('mongoose')

const connectDB = async()=>{
    try{
       await mongoose.connect('mongodb+srv://shrutikore397_db_user:Shruti%40123@cluster0.pfoh0ie.mongodb.net/?appName=Cluster0')
       console.log('Database connected')

    }catch(error){
        console.log(error)
        console.log('Failed to connect !!')

    }
    
}

module.exports = connectDB