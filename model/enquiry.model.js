let mongoose=require("mongoose");
let userEnquireSchema=mongoose.Schema({ // inside this declared a required filed name/sectures 

    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    phone:{
        type:String,
        required:true
    },
    message:{
        type:String,
        required:true
    },
});
let enquiryModel=mongoose.model("enquiry",userEnquireSchema)
module.exports=enquiryModel;

