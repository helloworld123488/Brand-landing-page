const mongoose = require('mongoose');
mongoose.connect('mongodb://localhost:27017/firstclientdb')
    .then(()=>console.log('mongodb connected'))
    .catch(()=>console.log('mongodb is not connected',err))