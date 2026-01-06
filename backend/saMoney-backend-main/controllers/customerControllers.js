const db = require("../models/db.js");

const customerList = async (req, res) => {
  try {
    const employees = await db.manyOrNone(
      "select makh, cccd, hoten, email, sdt from khachhang where 1=1",
      []
    );
    res.status(200).json([...employees]);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// add new employee
const addCustomer = async (req, res) => {
  const { name, email, phone, identification } = req.body;
  try {
    const employees = await db.query(
      "insert into khachhang (hoten, email, sdt,cccd) VALUES ($1, $2, $3,$4) returning *",
      [name, email, phone, identification]
    );
    res.status(200).json([...employees]);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
// edit employee
const editCustomer = async (req, res) => {
  const { hoten, email, sdt, cccd, diachi, sinhnhat, makhachhang } = req.body;
  try {
    const employees = await db.query(
      "update khachhang set hoten=$1, email=$2, sdt=$3, cccd=$4,diachi=$5,ngaysinh=$6 where makh=$7 returning *",
      [hoten, email, sdt, cccd, diachi, sinhnhat, makhachhang]
    );
    res.status(200).json([...employees]);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
//delete employee
// const deleteCustomer= async(req,res)=>{
//     const {makhachhang}=req.body
// 	try {
// 		const employees = await db.query('delete from khachhang where makh=$1 returning *',[makhachhang]);
// 		res.status(200).json([...employees]);
// 	} catch(err) {
// 		res.status(400).json({error: err.message})
// 	}
// };

// Lấy ID từ URL (req.params) thay vì Body
const deleteCustomer = async (req, res) => {
  const { id } = req.params; // Sửa makhachhang thành id và dùng req.params
  try {
    // Kiểm tra xem ID có tồn tại không trước khi xóa
    if (!id) {
      return res.status(400).json({ error: "Thiếu ID khách hàng" });
    }

    const employees = await db.query(
      "delete from khachhang where makh=$1 returning *",
      [id]
    );

    // Kiểm tra nếu không xóa được dòng nào (khách không tồn tại)
    if (employees.length === 0) {
      // Có thể trả về 404 hoặc chỉ báo thành công giả để frontend không lỗi
      // Trả về mảng rỗng
    }

    res.status(200).json([...employees]);
  } catch (err) {
    // Bắt lỗi khóa ngoại (nếu khách đang có sổ tiết kiệm)
    if (err.code === "23503") {
      return res
        .status(400)
        .json({ error: "Không thể xóa: Khách hàng này đang có sổ tiết kiệm!" });
    }
    res.status(400).json({ error: err.message });
  }
};

const customerId = async (req, res) => {
  const { id } = req.params;
  try {
    const customer = await db.oneOrNone(
      "select hoten, email from khachhang where makh=$1 limit 1",
      [id]
    );
    res.status(200).json(customer);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

module.exports = {
  customerList,
  addCustomer,
  editCustomer,
  deleteCustomer,
  customerId,
};
