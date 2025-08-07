const clc = require('cli-color');
const mongoose = require('mongoose');

mongoose.connect(process.env.MONGO_URI).then(()=>{
    console.log(clc.greenBright('Database connected successfully'));
}).catch((err)=>{
    console.error(clc.redBright('Database connection failed:', err));
}); 