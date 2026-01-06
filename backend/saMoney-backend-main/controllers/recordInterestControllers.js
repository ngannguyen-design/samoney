const db = require("../models/db.js");

//
const getInfRecordInterest = async (req, res) => {
  // const{makh,maphieuguitien}=req.body
  const { makh, maphieuguitien } = req.query;
  try {
    const infRecordInterest = await db.oneOrNone(
      "select * from khachhang, phieuguitien where khachhang.makh=phieuguitien.makh and khachhang.makh=$1 and phieuguitien.maphieuguitien=$2",
      [makh, maphieuguitien]
    );
    res.status(200).json(infRecordInterest);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
//
const addRecordInterest = async (req, res) => {
  const {
    makh,
    maphieuguitien,
    ngayrutlai,
    maloaitietkiem,
    sotientra,
    manhanvien,
  } = req.body;
  try {
    const infRecordInterest = await db.oneOrNone(
      "insert into phieutralai (makh, maphieuguitien,ngayrutlai, maloaitietkiem, sotientralai, manhanvien) VALUES ($1,$2,$3,$4,$5,$6) returning *",
      [makh, maphieuguitien, ngayrutlai, maloaitietkiem, sotientra, manhanvien]
    );
    res.status(200).json(infRecordInterest);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const getDepositSlipId = async (req, res) => {
  const { makh, manhanvien } = req.query;
  try {
    const maphieuguitiens = await db.manyOrNone(
      "select maphieuguitien, soduhienco from phieuguitien where makh=$1",
      [makh]
    );
    res.status(200).json([...maphieuguitiens]);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// const withdraw = async (req, res) => {
//   const { makh, manhanvien, maphieuguitien } = req.body;
//   console.log(makh, manhanvien, maphieuguitien);
//   try {
//     await db.query(
//       "update phieuguitien set ngayrut = now() where maphieuguitien = $1 and ngayrut is null",
//       [maphieuguitien]
//     );
//   } catch (error) {
//     res.status(400).json({ error: error.message });
//   }
// };

const withdraw = async (req, res) => {
  const { maphieuguitien } = req.body;
  console.log("📥 Server nhận yêu cầu rút sổ:", maphieuguitien);

  try {
    // 1. Kiểm tra sổ
    const checkPhieu = await db.oneOrNone(
      "SELECT * FROM phieuguitien WHERE maphieuguitien = $1 AND ngayrut IS NULL",
      [maphieuguitien]
    );

    if (!checkPhieu) {
      console.log("❌ Passbook ID not found or already withdrawn");
      return res
        .status(400)
        .json({ error: "❌ Passbook ID not found or already withdrawn!" });
    }

    // 2. Cập nhật ngày rút
    await db.query(
      "UPDATE phieuguitien SET ngayrut = NOW() WHERE maphieuguitien = $1",
      [maphieuguitien]
    );

    console.log("✅ Đã cập nhật Database thành công!");

    // 3. TRẢ LỜI FRONTEND
    return res.status(200).json({
      message: "Rút tiền thành công!",
      data: checkPhieu,
    });
  } catch (error) {
    console.error("❌ Lỗi Server:", error);
    return res.status(500).json({ error: "Lỗi Server: " + error.message });
  }
};

module.exports = {
  // ... các hàm khác ...
  withdraw, // Đừng quên dòng này
};

module.exports = {
  getInfRecordInterest,
  addRecordInterest,
  getDepositSlipId,
  withdraw,
};
