/*
const express=require('express');
const { 
	getInfRecordInterest,
	addRecordInterest,
	getDepositSlipId,
	withdraw
}=require('../controllers/recordInterestControllers');

const router=express.Router();
//
router.get('/dummy1',getInfRecordInterest);

//
router.post('/dummy2',addRecordInterest);

//
router.get('/', getDepositSlipId)

router.post('/create-record-interest', withdraw)

module.exports=router;
*/
const express = require("express");
const {
  getInfRecordInterest,
  addRecordInterest,
  getDepositSlipId,
  withdraw,
} = require("../controllers/recordInterestControllers"); // Đảm bảo tên file này đúng với thực tế

const router = express.Router();

// router.get('/dummy1',getInfRecordInterest); // Có thể bỏ hoặc giữ
// router.post('/dummy2',addRecordInterest);   // Có thể bỏ hoặc giữ

router.post("/withdraw", withdraw);

// Lấy danh sách sổ (Cho dropdown)
router.get("/", getDepositSlipId);

// Trỏ vào hàm Ghi Lãi (addRecordInterest) thay vì Rút tiền (withdraw)
router.post("/create-record-interest", addRecordInterest);

module.exports = router;
