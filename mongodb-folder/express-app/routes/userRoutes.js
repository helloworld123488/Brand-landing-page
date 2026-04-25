const express=require('express');
const router=express.Router();
const User=require('.././models/user.js');


//create
router.post('/',async(req,res)=>{
    const user=new User(req.body);
    const saved=user.save();
    req.body(saved);
})
//readall
router.get('/',async(req,res)=>{
    const readall=await User.find();
    req.body(readall);
})
//readone
router.get('/:id',async(req,res)=>{
    const readone=await User.findById();
    req.body(readone);
})
//update
router.put('/:id',async(req,res)=>{
    const update=await User.findByIdAndUpdate();
    req.body(update);
})

//delete
router.delete('/:id',async(req,res)=>{
    await User.findByIdAndDelete();
    res.sendStatus(204);
});

module.exports=router; 