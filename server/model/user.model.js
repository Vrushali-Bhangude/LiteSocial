import mongoose, { model, Schema } from "mongoose";


const userSchema = new mongoose.Schema({
    name :{
        type:String,
        required : true
    },
    email :{
        type:String,
        required : true,
        unique : true
    },
    password :{
        type:String,
        required : true
    },
    userName :{
        type:String,
        required : true,
        unique : true
    },
    user_info :{
        bio :{
            type :String,
            default : "i am user of liteSocial"
        },
        location : {
            type : String, 
        
        },
        userProfile : {
            type : String ,
            default : "https://static.vecteezy.com/system/resources/thumbnails/001/840/618/small/picture-profile-icon-male-icon-human-or-people-sign-and-symbol-free-vector.jpg"
        },
        accountType : {
            type : String,
            default : "public",
            enum : ["public", "private"]
        }
    },

    posts : [{
        type : Schema.Types.ObjectId,
        ref : "Posts"
    }],

    followers : [{
        type : Schema.Types.ObjectId,
        ref: "User"
    }],

    following : [{
        type : Schema.Types.ObjectId,
        ref: "User"
    }]

})

const User = model("User", userSchema);
export default User;
