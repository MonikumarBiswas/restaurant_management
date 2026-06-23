const mongoose = require('mongoose')

const userSchema = mongoose.Schema({
    
     name :{
        type:String,
        required:[true]
     },
     age :{
        type:Number,
        required:[true]
     },
     email:{
        type:String,
        required:[true]
     },
     password:{
        type:String,
        required:[true]
     },

      confirm_password:{
        type:String,
        required:[true]
     },

     userType:{
       type : String ,
       enum:[
        "organizer",
        "audience"
        ],
        default:"audience",
        required:[true]
     }
})

module.exports = mongoose.model('User',userSchema); 