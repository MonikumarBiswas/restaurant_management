const express = require('express');
const Users = require('../models/users')
const  mongoose = require('mongoose');

const router = express.Router();

router.get('/profile/:id', async (req, res) => {
    try {
        const id = req.params.id;

        const user = await Users.findById(id);

        if (!user) {
            return res.status(404).send('User not found');
        }

        res.send(`Welcome ${user.name} to your profile.`);
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

router.post('/login/:id',async(req,res)=>{
    const id = req.params.id ;
    const user = await Users.findById(id);

    if(!user){
        return res.status(404).send('user not found...') ;
    }


    try{
        if(user){
            const uname = user.name ; 
            const pass = user.confirm_password ;
            const {name ,password} = req.body ;
            if(pass == password && name == uname){
                res.send('welcome to home page...');
            }
            else{
                res.send('try again...');
            }
        }
        
    }
    catch(err){
        console.error();
        res.send('internal error...');
    };
    

})


router.post('/signup',async(req,res)=>{
   
    const user = new Users(req.body)
    await user.save() ;
    res.json({user })

})

module.exports = router ; 