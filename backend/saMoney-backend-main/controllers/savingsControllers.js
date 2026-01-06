const db = require("../models/db.js");

const savingList = async (req, res) => {
  try {
    const employees = await db.manyOrNone(
      "select khachhang.makh, tenloaitietkiem, hoten, soduhienco, ngayrut from khachhang, phieuguitien, loaitietkiem where khachhang.makh=phieuguitien.makh and phieuguitien.maloaitietkiem=loaitietkiem.maloaitietkiem",
      []
    );
    res.status(200).json([...employees]);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

const depositSlip = async (req, res) => {
  console.log("test");
  const {
    makh,
    manhanvien,
    ngaygui,
    maloaitietkiem,
    ngaydaohan,
    sotienguibandau,
  } = req.body;

  console.log(
    makh,
    manhanvien,
    ngaygui,
    maloaitietkiem,
    ngaydaohan,
    sotienguibandau
  );

  try {
    const newdepositSlip = await db.query(
      "insert into phieuguitien (makh,manhanvien,maloaitietkiem, sotienguibandau, ngaydaohan, soduhienco) VALUES ($1, $2,$3,$4, $5, $6) returning *",
      [
        makh,
        manhanvien,
        maloaitietkiem,
        sotienguibandau,
        ngaydaohan,
        sotienguibandau,
      ]
    );
    console.log(newdepositSlip);
    res.status(200).json(newdepositSlip);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

module.exports = {
  savingList,
  depositSlip,
};
