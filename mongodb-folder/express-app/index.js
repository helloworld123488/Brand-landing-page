const express=require('express');
const mongoose=require('mongoose');
const app=express();

app.use(express.json());
app.use('/api/users',require('./routes/userRoutes'));
app.use('/api/contacts',require('./routes/contactRoutes'));
app.listen(3000,() => console.log('server is listening to the port 3000'));