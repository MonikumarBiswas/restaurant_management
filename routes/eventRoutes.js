const express = require('express');
const Events = require('../models/event')
const  mongoose = require('mongoose');
const event = require('../models/event');

const router = express.Router();

router.get('/showevent',async (req,res)=>{
    const event = await Events.findById('6a34528d8b3c307b6dfb719e');
       res.json({
            title: event.title,
            description: event.description,
            eventDate: event.eventDate
        });
})

router.post('/eventRegistration',async(req,res)=>{
    
    const event = new Events(req.body)
    await event.save() ;
    res.json({event })

})

module.exports = router ; 