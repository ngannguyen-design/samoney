

const express=require('express');
const { reportsl }=require('../controllers/monthlyReportsControllers');

const router=express.Router();

//
router.get('/', reportsl);

module.exports=router;


