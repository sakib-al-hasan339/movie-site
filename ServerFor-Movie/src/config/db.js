let mongoose = require('mongoose')

let connectDB = async ()=>{
    try {
     await  mongoose.connect('mongodb://127.0.0.1:27017/MovieDB')
        console.log('Connected to MongoDB')        
        
    } catch (error) {
        console.log('server dont run');
        
    }
}

module.exports = connectDB  