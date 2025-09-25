const enqModel = require('./../models/enquiryModel')
let userInsert = (req,res)=>{

let {name, email, phone , message} = req.body;
let userObj = new enqModel ({
    name,
    email,
    phone,
    message
});

userObj.save().then(()=>{
res.send({status:1 , message:"Added !!!"});

}).catch((er)=>{
    res.send({status:0 , message:"Not addedd !!!"})
})

}

let userList =async (req,res)=>{

    let enquiryList =await enqModel.find();
    res.status(200).json({status:1, enquiryRes:enquiryList});
}


module.exports = {userInsert , userList}