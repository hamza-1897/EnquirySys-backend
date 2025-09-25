let express = require('express');
let mongoose = require('mongoose');
let cors = require('cors')
const enquiryRoute = require('./App/routes/enquiryroute');
require('dotenv').config();
let app = express();
app.use(express.json());
app.use(cors());


app.use('/api/enquirySys/',enquiryRoute);




//DB Connection
mongoose.connect(process.env.DBURL ).then(()=>{
    console.log("connected to DB");
    app.listen(process.env.PORT ,()=>{
        console.log("App is listing")
    })
}).catch((er)=>{console.log(er)})