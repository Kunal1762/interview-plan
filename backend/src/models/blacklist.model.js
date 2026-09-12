const mongoose=require("mongoose")

const blacklistTokenSchema=mongoose.Schema({
    token:{
        type:String,
        required:[true, "Token required"]
    },
    
},
{
    timestamps:true
})

const blacklistModel=mongoose.model("blacklistTokens",blacklistTokenSchema);

module.exports=blacklistModel;
