const express = require("express");
const {
  customerList,
  addCustomer,
  editCustomer,
  deleteCustomer,
  customerId,
} = require("../controllers/customerControllers");

const router = express.Router();

//
router.get("/", customerList);

//
router.get("/:id", customerId);

//
router.post("/", addCustomer);

//
router.patch("/", editCustomer);

//
//router.delete('/',deleteCustomer);
router.delete("/:id", deleteCustomer);

module.exports = router;
