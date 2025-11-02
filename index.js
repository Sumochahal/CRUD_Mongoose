let express=require("express");
let mongoose=require("mongoose");
//call a model of database 
let enquiryModel=require('./model/enquiry.model');
require("dotenv").config();
// connect to db
let app=express();
app.use(express.json());
// post api se data insert krna
app.post('/enquiry-insert',(req,res)=>{
    let{name,email,phone,message}=req.body;
    let enquiry=new enquiryModel({name,email,phone,message});// key and value ka name same hai to only one value othrwise object banan padega then mentions as key and value forms
    enquiry.save().then(()=>{
        res.send({staus:1,messages:"enquiry messages sucessfully"})
    }).catch((err)=>{
        res.send({staus:0,messages:"error while saving data",error:err})

    })
});
// data fetch/view krana
app.get('/enquiry-list', async (req, res) => {
  try {
    let enquiryList = await enquiryModel.find();
    res.send(enquiryList);
    res.send({ status: 1, data: enquiryList });
  } catch (err) {
    res.send({ status: 0, message: "Error while fetching data", error: err });
  }
});
// app.get('/enquiry-list',async(req,res)=>{// list fetch kr skte hai DB se without try catch k bhi
//     let enquiryList=await enquiryModel.find();
//     res.send(enquiryList);
// });
// data delete...
app.delete('/enquiry-delete/:id', async (req, res) => {
  let enquiryId = req.params.id;
  let deletedEnquiry = await enquiryModel.findByIdAndDelete(enquiryId);
  res.send({
    status: 1,
    message: "Enquiry deleted successfully",
    id: enquiryId,
    delResponse: deletedEnquiry
  });
});

// app.delete('/inquiry-delete/:id',async(req,res)=>{
//     let enquiryId = req.params.id;
//     let deletedEnquiry = await enquiryModel.findByIdAndDelete(enquiryId);
//     res.send(deletedEnquiry);

// });

app.put('/enquiry-update/:id', async (req, res) => {
  let enquiryId = req.params.id;
  let updateData = req.body;
  let updateEnquiry = await enquiryModel.findByIdAndUpdate(enquiryId, updateData, { new: true });
  res.send({
    status: 1,
    message: "Enquiry updated successfully",
    id: enquiryId,
    delResponse: updateEnquiry
  });
});


mongoose.connect(process.env.DBURL)
.then(() =>{
    console.log('Connected!');

app.listen(process.env.PORT,()=>{
    console.log("runing at sucessfully " + process.env.PORT)
});
});
