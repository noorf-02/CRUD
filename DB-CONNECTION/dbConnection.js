const mongoose= require('mongoose');

function connectDb(){
    mongoose.connect(process.env.URL).then(()=>{
        console.log('The DB is connected');
    }).catch(err=>{
        console.log('Error in DB connection');
    })
}

module.exports = connectDb;