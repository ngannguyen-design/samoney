const express = require("express");
const cors = require("cors"); // Gọi thư viện
require("dotenv").config();
//const cors = require("cors");
const cron = require("node-cron");

const userRoutes = require("./routes/userRoutes.js");
const changeRegulationsRoutes = require("./routes/changeRegulationsRoutes.js");
const dailyReportsRoutes = require("./routes/dailyReportsRoutes.js");
const economicalTypeRoutes = require("./routes/economicalTypeRoutes.js");
const employeeRoutes = require("./routes/employeeRoutes.js");
const monthlyReportsRoutes = require("./routes/monthlyReportsRoutes.js");
const savingsRoutes = require("./routes/savingsRoutes.js");
const customerRoutes = require("./routes/customerRoutes.js");
const changeMinimumDepositRoute = require("./routes/changeMinimumDepositRoute.js");
const recordInterestRoutes = require("./routes/recordInterestRoutes.js");
const db = require("./models/db.js");

const app = express();
app.use(cors()); // Cho phép mọi nơi kết nối

// MIDDLEWARE
app.use(
  cors({
    origin: "http://localhost:3000",
  })
);
app.use(express.json());

app.use("/api/user", userRoutes);
app.use("/api/change-regulations", changeRegulationsRoutes);
app.use("/api/daily-reports", dailyReportsRoutes);
app.use("/api/economical-type", economicalTypeRoutes);
app.use("/api/employee-list", employeeRoutes);
app.use("/api/monthly-reports", monthlyReportsRoutes);
app.use("/api/savings", savingsRoutes);
app.use("/api/customers", customerRoutes);
app.use("/api/change-minimum-deposit", changeMinimumDepositRoute);
app.use("/api/record-interest", recordInterestRoutes);
// app.get('/', (req, res) => {
//     res.json({mssg: 'hello'});
// })

// app.get('/api/employee-list', async (req, res, next) => {
// 	try {

// 		const employees = await db.manyOrNone('select * from nhanvien where 1=1', []);
// 		res.status(200).json([...employees]);
// 	} catch(err) {
// 		res.status(400).json({error: err.message})
// 	}
// });

// db.connect()
// 	.then(() => {
// 		app.listen(process.env.PORT, () => {
// 			console.log('Listening on port', process.env.PORT);
// 		});
// 	})
// 	.catch(error => console.log(error.message || error));

// (async function () {
//   await db.connect();
//   app.listen(process.env.PORT, () => {
//     console.log("Listening on port", process.env.PORT);
//   });
//   cron.schedule(" * * * * *", async () => {
//     // auto update số dư hiện có đối với kỳ hạn không thời hạn
//     await db.query(
//       "update phieuguitien set soduhienco = phieuguitien.soduhienco + (phieuguitien.soduhienco * phieuguitien.laisuatapdung / 360), laiphatsinh = phieuguitien.laiphatsinh + (phieuguitien.soduhienco * phieuguitien.laisuatapdung / 360) from (select maphieuguitien, sotienguibandau ,soduhienco, laisuatapdung from phieuguitien, loaitietkiem where phieuguitien.maloaitietkiem = loaitietkiem.maloaitietkiem and kyhan = -1 and ngayrut is null) as temp where temp.maphieuguitien = phieuguitien.maphieuguitien",
//       []
//     );
//     await db.query(
//       "insert into phieuguitien(sotienguibandau, soduhienco, maloaitietkiem, ngaydaohan, ngaydaohantruocdo) select soduhienco + (((soduhienco * laisuatapdung) / 360) * kyhan * 30), soduhienco + (((soduhienco * laisuatapdung) / 360) * kyhan * 30), temp.maloaitietkiem, now() + kyhan * interval '30 day', ngaydaohan - interval '1 day' from (select phieuguitien.maloaitietkiem, soduhienco, laisuatapdung, kyhan, ngaydaohan from phieuguitien, loaitietkiem where phieuguitien.maloaitietkiem = loaitietkiem.maloaitietkiem and kyhan <> -1 and ngayrut is null and now() > ngaydaohan) as temp"
//     );
//     await db.query(
//       "update phieuguitien set ngayrut = now() from (select maphieuguitien from phieuguitien, loaitietkiem where phieuguitien.maloaitietkiem = loaitietkiem.maloaitietkiem and kyhan <> -1 and ngayrut is null and now() > ngaydaohan) as temp where phieuguitien.maphieuguitien = temp.maphieuguitien;"
//     );
//     //console.log('run already!');
//   });
// })();

// --- ĐOẠN CODE KHỞI ĐỘNG SERVER & TÍNH LÃI CHUẨN ---

(async function () {
  try {
    // 1. Kết nối Database
    await db.connect();
    console.log("✅ Đã kết nối Database thành công!");

    const PORT = process.env.PORT || 4000;
    app.listen(PORT, () => {
      console.log(`✅ Server đang chạy tại cổng: ${PORT}`);
    });

    // 2. Cron Job tính lãi (Chạy mỗi phút để test)
    cron.schedule("* * * * *", async () => {
      console.log("⏳ Đang tính lãi (Mỗi phút)...");

      try {
        // -----------------------------------------------------------
        // TRƯỜNG HỢP A: KHÔNG KỲ HẠN (Demand Deposit - kyhan = 0)
        // -> Cộng lãi thẳng vào Gốc (soduhienco)
        // -----------------------------------------------------------
        await db.query(
          `UPDATE phieuguitien 
                 SET 
                    soduhienco = phieuguitien.soduhienco + (phieuguitien.soduhienco * loaitietkiem.laisuathientai / 100 / 360), 
                    laiphatsinh = COALESCE(phieuguitien.laiphatsinh, 0) + (phieuguitien.soduhienco * loaitietkiem.laisuathientai / 100 / 360)
                 FROM loaitietkiem
                 WHERE phieuguitien.maloaitietkiem = loaitietkiem.maloaitietkiem 
                   AND loaitietkiem.kyhan = 0
                   AND phieuguitien.ngayrut IS NULL;`
        );

        // -----------------------------------------------------------
        // TRƯỜNG HỢP B: CÓ KỲ HẠN (Fixed Deposit - kyhan > 0)
        // -> Chỉ cộng vào Lãi phát sinh (laiphatsinh), Gốc giữ nguyên
        // -----------------------------------------------------------
        await db.query(
          `UPDATE phieuguitien 
                 SET 
                    laiphatsinh = COALESCE(phieuguitien.laiphatsinh, 0) + (phieuguitien.sotienguibandau * loaitietkiem.laisuathientai / 100 / 360)
                 FROM loaitietkiem
                 WHERE phieuguitien.maloaitietkiem = loaitietkiem.maloaitietkiem 
                   AND loaitietkiem.kyhan > 0
                   AND phieuguitien.ngayrut IS NULL;`
        );

        console.log("✅ Đã cập nhật lãi thành công!");
      } catch (error) {
        console.error("❌ Lỗi tính lãi:", error.message);
      }
    });
  } catch (error) {
    console.error("❌ Lỗi khởi động Server:", error);
  }
})();

// db.query('insert into nhanvien(hotennv, email ,matkhau, sdt ,phanquyen) values($1, $2, $3, $4, $5)', ['test', 'test@gmail.com', 'nhuthien', '0935708278' ,'none'])
// 	.then(data => console.log(data));

// (async function() {
// 	const user = await db.any('select * from nhanvien where email = $1', ['test@gmail.com']);
// 	console.log(user);
// })();

// (async function() {
// 	const user = await db.any('select * from khachhang where 1 = 1', []);
// 	console.log(user);
// })();

// (async function() {
// 	const user = await db.any('select * from khachhang', []);
// 	console.log(user);
// })();
