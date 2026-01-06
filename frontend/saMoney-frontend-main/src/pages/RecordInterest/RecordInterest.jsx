import { useNavigate } from "react-router-dom";
import mainPic from "../../assets/undraw_card_postal_-5-wvw.svg";
import styles from "./RecordInterest.module.css";
import React, { useState, useEffect } from "react";

const RecordInterest = () => {
  const [makh, setMakh] = useState();
  //const { manhanvien } = JSON.parse(localStorage.getItem("user"));

  //
  // Lấy toàn bộ thông tin User đang đăng nhập
  const userStorage = localStorage.getItem("user");
  const userData = userStorage ? JSON.parse(userStorage) : {};

  // Tìm "manhanvien". Nếu không thấy thì tìm "id", "username".
  // Nếu vẫn không thấy thì lấy tạm "admin" để không bị khóa nút.
  const manhanvien =
    userData.manhanvien || userData.id || userData.username || "admin";

  // In ra kiểm tra xem nó lấy được cái gì
  console.log("Mã nhân viên hiện tại:", manhanvien);
  //

  const [maphieuguitiens, setMaphieuguitiens] = useState([]);
  const [hoten, setHoten] = useState("");
  const [soduhienco, setSoduhienco] = useState();
  const [maphieuguitien, setMaphieuguitien] = useState();
  const navigate = useNavigate();
  // console.log(manhanvien);

  useEffect(() => {
    (async function () {
      const res = await fetch(
        `http://localhost:4000/api/record-interest?makh=${makh}&manhanvien=${manhanvien}`
      );
      const json = await res.json();
      if (res.ok) {
        // console.log(json);
        setMaphieuguitiens(json);

        // 👇 THÊM ĐOẠN NÀY: Tự động chọn phiếu đầu tiên 👇
        if (json && json.length > 0) {
          setMaphieuguitien(json[0].maphieuguitien); // Set ID mặc định
          setSoduhienco(json[0].soduhienco); // Set Tiền mặc định
        } else {
          // Nếu khách không có phiếu nào thì xóa trắng
          setMaphieuguitien("");
          setSoduhienco("");
        }
        // 👆 HẾT ĐOẠN THÊM 👆
      }
    })();
  }, [makh, manhanvien]);

  useEffect(() => {
    (async function () {
      const res = await fetch(`http://localhost:4000/api/customers/${makh}`);
      const json = await res.json();
      if (res.ok) {
        // console.log(json);
        setHoten((json && json.hoten) || "");
      }
    })();
  }, [makh]);

  /*
  const changeHandler = (e) => {
    setMaphieuguitien(e.target.value);
    maphieuguitiens.forEach((elem) => {
      if (elem.maphieuguitien === Number(e.target.value)) {
        setSoduhienco(elem.soduhienco);
        // setMaphieuguitien(elem.maphieuguitien);
      }
    });
    // console.log(maphieuguitien);
  };
*/

  const changeHandler = (e) => {
    // Ép kiểu về Number để so sánh chính xác với dữ liệu trong mảng
    const val = Number(e.target.value);
    setMaphieuguitien(val);

    // Dùng hàm .find() gọn gàng hơn
    const selectedItem = maphieuguitiens.find(
      (elem) => elem.maphieuguitien === val
    );
    if (selectedItem) {
      setSoduhienco(selectedItem.soduhienco);
    } else {
      setSoduhienco("");
    }
  };

  /*
  const submitHandler = async (e) => {
    console.log(maphieuguitien);
    await fetch(
      "http://localhost:4000/api/record-interest/create-record-interest",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          makh,
          manhanvien,
          maphieuguitien,
        }),
      }
    );

    navigate("/saving-list");
  };
*/

  const submitHandler = async (e) => {
    // 1. Chuẩn bị dữ liệu đầy đủ 6 món để khớp với Backend
    const dataToSend = {
      makh: makh,
      manhanvien: manhanvien,
      maphieuguitien: maphieuguitien,

      // 👇 BỔ SUNG CÁC MÓN CÒN THIẾU 👇
      ngayrutlai: new Date().toISOString().split("T")[0], // Lấy ngày hôm nay
      sotientra: 0, // Tạm thời gửi 0 (vì chưa có logic tính lãi)
      maloaitietkiem: 1, // Tạm thời gửi 1 (hoặc bạn phải lấy từ API về)
    };

    console.log("Đang gửi dữ liệu:", dataToSend); // Xem log để check

    try {
      const res = await fetch(
        "http://localhost:4000/api/record-interest/create-record-interest",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(dataToSend),
        }
      );

      // 2. Kiểm tra xem Backend trả lời thế nào
      const data = await res.json();

      if (res.ok) {
        alert("Lưu phiếu thành công!"); // Báo cho người dùng biết
        navigate("/saving-list"); // Chuyển trang
      } else {
        // Nếu lỗi thì hiện thông báo lỗi từ Backend gửi về
        alert("Lỗi: " + (data.error || "Không thể lưu"));
        console.error("Lỗi backend:", data);
      }
    } catch (err) {
      alert("Lỗi kết nối Server!");
      console.error(err);
    }
  };

  return (
    <div className={styles.container}>
      <img src={mainPic} alt="" className={styles.mainPic}></img>
      <div className={styles.shapeBackGround}></div>
      <div className={styles.shapeOpacity}></div>
      <label className={styles.lblMain}>Take notes to record interest</label>
      <label className={styles.lblCusID}>Customer's ID</label>

      <input
        value={makh}
        onChange={(e) => setMakh(e.target.value)}
        type="text"
        className={styles.txbCusID}
      ></input>

      <label className={styles.lblCusName}>Customer's full name</label>
      <input
        value={hoten}
        readOnly
        type="text"
        className={styles.txbCusName}
      ></input>

      {/* <label className={styles.labelEmpID}>Employee's ID</label>
			<input value={manhanvien} onChange={e => setManhanvien(e.target.value)} type="text" className={styles.txbEmpID}></input>
 */}

      <label className={styles.labelDeSpID}>Deposit slip's ID</label>
      {/* <input type="text" className={styles.txbDeSpID}></input> */}
      <select
        className={styles.txbDeSpID}
        onChange={changeHandler}
        //
        value={maphieuguitien}
      >
        {maphieuguitiens.map((elem) => (
          <option key={elem.maphieuguitien} value={elem.maphieuguitien}>
            {elem.maphieuguitien}
          </option>
        ))}
      </select>

      {/* <input type="date" className={styles.selectDeposit}></input>
			<label className={styles.lblDeposit}>Deposit date</label>
			<label className={styles.lblNextMaturity}>Next maturity date</label>
			<input type="date" className={styles.selectNextMaturity}></input>
			<label className={styles.lblInterestPayment}>Interest payment date</label>
			<input type="date" className={styles.selectInterestPayment}></input>
			<label className={styles.lblEconomicalType}>Economical type</label>
			<select className={styles.selectEconomicalType}>
				<option value="DemandDeposit">Demand deposit</option>
				<option value="3Months">3 months</option>
				<option value="6Months">6 months</option>
			</select>
			<label className={styles.lblInterestRate}>Interest rate</label>
			<input type="text" className={styles.txbInterestRate} readOnly></input>
			<label className={styles.lblAvlbBalances}>Available balances</label>
		<input type="text" className={styles.txbAvlbBalances}></input> */}
      <label className={styles.lblAvlbBalances}>Available balances</label>
      <input
        readOnly
        value={soduhienco}
        type="text"
        className={styles.txbAvlbBalances}
      ></input>
      <label className={styles.lblUnit}>Unit</label>
      <input
        type="text"
        className={styles.txbUnit}
        value="VND"
        readOnly
      ></input>
      <button
        //disabled={!makh || !manhanvien || !hoten}
        disabled={!makh || !hoten || !maphieuguitien}
        className={styles.btnCreate}
        onClick={submitHandler}
      >
        Create
      </button>
    </div>
  );
};

export default RecordInterest;
