import mainPic from "../../assets/undraw_wordpress_utxt.svg";
import styles from "./DepositSlip.module.css";
import React from "react";
import { useState, useEffect } from "react";
import date from "date-and-time";
import { useNavigate } from "react-router-dom";
//import 'react-datepicker/dist/react-datepicker.css';

const DepositSlip = () => {
  const [makh, setMakh] = useState();
  const [hoten, setHoten] = useState();
  const [email, setEmail] = useState();
  const [loaitietkiems, setLoaitietkiems] = useState([]);
  const [maloaitietkiem, setMaloaitietkiem] = useState();
  const [kyhan, setKyhan] = useState();
  const [laisuathientai, setLaisuathientai] = useState();
  const [ngaygui, setNgaygui] = useState(null);
  const [sotienguibandau, setSotienguibandau] = useState(0);
  const [sotienguitoithieu, setSotienguitoithieu] = useState(0);
  const [ngaydaohan, setNgaydaohan] = useState(null);
  const [khachhang, setKhachhang] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    (async function () {
      const res = await fetch("http://localhost:4000/api/economical-type");
      const json = await res.json();

      if (res.ok) {
        setLoaitietkiems(json);
      }
    })();
  }, []);

  useEffect(() => {
    (async function () {
      const res = await fetch(
        "http://localhost:4000/api/change-minimum-deposit"
      );
      const json = await res.json();
      if (res.ok) {
        // console.log(json);
        setSotienguitoithieu(
          json[0].giatri.split("$")[1].split(".")[0].replaceAll(",", "")
        );
      }
    })();
  }, []);

  /*
  useEffect(() => {
    (async function () {
      const res = await fetch("http://localhost:4000/api/customers/" + makh);
      const json = await res.json();
      setKhachhang(json);
      // console.log(khachhang);
      // console.log(json);
      if (res.ok) {
        // uu tien lay theo dang danh sach [0]
        const data = Array.isArray(json) ? json[0] : json;
        setHoten((data && data.hoten) || "");
        setEmail((data && data.email) || "");
      }
    })();
  }, [makh]);
  */
  useEffect(() => {
    if (!makh) return; // Nếu chưa nhập gì thì không gọi server

    (async function () {
      try {
        // Lưu ý: Kiểm tra xem server bạn dùng /v1 hay không.
        // Nếu không chạy, hãy thử xóa chữ /v1 đi nhé.
        const res = await fetch("http://localhost:4000/api/customers/" + makh);

        /*
		if(res.ok) {
                setHoten(json && json.hoten || '');
                setEmail(json && json.email || '');
            }
		*/

        if (res.ok) {
          const json = await res.json();
          console.log("Dữ liệu Server trả về:", json); // Xem log ở F12 để kiểm tra

          // Xử lý thông minh: Dù là Mảng hay Object đều đọc được
          let data = json;
          if (Array.isArray(json)) {
            data = json[0]; // Nếu là mảng thì lấy phần tử đầu tiên
          }

          // Điền dữ liệu vào ô
          if (data) {
            setHoten(data.hoten || "");
            setEmail(data.email || "");
            //
            setKhachhang(data);
          }
        } else {
          console.log("Lỗi kết nối:", res.status);
        }
      } catch (error) {
        console.log("Lỗi:", error);
      }
    })();
  }, [makh]);

  const createHandler = async (e) => {
    const { manhanvien } = JSON.parse(localStorage.getItem("user"));
    console.log(
      makh,
      ngaygui,
      maloaitietkiem,
      ngaydaohan,
      sotienguibandau,
      manhanvien
    );
    const res = await fetch("http://localhost:4000/api/savings", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        makh,
        ngaygui,
        maloaitietkiem,
        ngaydaohan,
        sotienguibandau,
        manhanvien,
      }),
    });

    navigate("/saving-list");
  };

  // console.log(loaitietkiems)
  const changeHanlder = (e) => {
    setMaloaitietkiem(e.target.value);
    console.log(loaitietkiems);
    // console.log(laisuathientai);
    loaitietkiems.forEach((elem) => {
      if (elem.maloaitietkiem === Number(e.target.value)) {
        setLaisuathientai(elem.laisuathientai);
        setKyhan(elem.kyhan);
      }
    });
  };

  const dateChange = (e) => {
    let distance = 0;
    if (Number(kyhan) > 0) {
      distance = 30 * Number(kyhan);
    }
    const now = new Date(e.target.value);
    setNgaygui(date.format(now, "YYYY-MM-DD"));
    const next = date.addDays(now, distance);
    setNgaydaohan(date.format(next, "YYYY-MM-DD"));
  };

  // console.log(Number(sotienguibandau) < Number(sotienguitoithieu), khachhang === null);

  return (
    <div className={styles.container}>
      <img className={styles.mainPic} src={mainPic} alt=""></img>
      <div className={styles.shapeOpacity}></div>
      <div className={styles.shapeBackGround}></div>
      <label className={styles.textMain}>Make a deposit slip</label>
      <label className={styles.labelCusName}>Customer's full name</label>
      <input
        type="text"
        className={styles.txbCusName}
        value={hoten}
        onChange={(e) => setHoten(e.target.value)}
        readOnly
      />
      <label className={styles.labelEmpID}>ID</label>
      <input
        type="text"
        className={styles.txbEmpID}
        value={makh}
        onChange={(e) => setMakh(e.target.value)}
      />
      <label className={styles.labelAddress}>Address</label>
      <input
        type="email"
        className={styles.txbAddress}
        placeholder="aaa@bbb.ccc"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        readOnly
      />
      <label className={styles.labelSelectType}>Economical type</label>
      <select
        className={styles.selectType}
        placeholderText="Select Economical type"
        value={maloaitietkiem}
        onChange={changeHanlder}
      >
        {loaitietkiems.map((loaitietkiem) => (
          <option
            key={loaitietkiem.maloaitietkiem}
            value={loaitietkiem.maloaitietkiem}
          >
            {loaitietkiem.tenloaitietkiem}
          </option>
        ))}
      </select>
      <label className={styles.labelDayCreate}>Day create</label>
      <input
        type="date"
        className={styles.selectDateCreate}
        onChange={dateChange}
      />
      <label className={styles.labelInterest}>Interest rate type</label>
      <input
        type="text"
        className={styles.txbInterest}
        value={laisuathientai}
        readOnly
      />

      <label className={styles.labelMaturity}>Maturity date</label>
      <input
        type="date"
        className={styles.selectMaturityDate}
        value={ngaydaohan}
        onChange={(e) => setNgaydaohan(e.target.value)}
      />

      <label className={styles.labelDeposit}>Deposit</label>
      <input
        type="text"
        className={styles.txbDeposit}
        value={sotienguibandau}
        onChange={(e) => setSotienguibandau(e.target.value)}
      />

      <label className={styles.labelUnit}>Unit</label>
      <input
        type="text"
        className={styles.txbUnit}
        value="VND"
        readOnly
      ></input>
      <label className={styles.labelNote}>
        *Minimum deposit amount is {sotienguitoithieu}
      </label>
      <button
        disabled={
          Number(sotienguibandau) < Number(sotienguitoithieu) ||
          khachhang === null
        }
        className={styles.btnCreate}
        onClick={createHandler}
      >
        Create
      </button>
    </div>
  );
};

export default DepositSlip;
