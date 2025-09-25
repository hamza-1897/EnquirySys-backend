let express = require('express');
const { userInsert, userList } = require('../controller/enquiryController');
let enquiryRoute = express.Router();

enquiryRoute.post('/insert-user',userInsert);

enquiryRoute.get('/list-user',userList);

module.exports = enquiryRoute;