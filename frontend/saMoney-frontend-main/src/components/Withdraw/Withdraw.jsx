import React, { useState } from "react";
import {
  Box,
  Button,
  TextField,
  Typography,
  Paper,
  Alert,
} from "@mui/material";

const Withdraw = () => {
  const [maSo, setMaSo] = useState("");
  const [message, setMessage] = useState(null);

  const handleWithdraw = async () => {
    // Dịch: Vui lòng nhập mã sổ
    if (!maSo) return alert("Please enter the Passbook ID!");

    try {
      const res = await fetch(
        "http://localhost:4000/api/record-interest/withdraw",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            maphieuguitien: maSo,
          }),
        }
      );

      const data = await res.json();

      if (res.ok) {
        setMessage({
          type: "success",
          // Dịch: Rút tiền thành công! Sổ đã đóng.
          text: "✅ Withdrawal successful! The account has been closed.",
        });
        setMaSo("");
      } else {
        setMessage({
          type: "error",
          // Dịch: Lỗi / Không thể rút tiền
          text: "❌ Error: " + (data.error || "Cannot withdraw funds"),
        });
      }
    } catch (error) {
      console.error(error);
      // Dịch: Lỗi kết nối Server
      setMessage({ type: "error", text: "❌ Server connection failed!" });
    }
  };

  return (
    <Box sx={{ display: "flex", justifyContent: "center", mt: 10 }}>
      <Paper
        elevation={3}
        sx={{ p: 4, width: "400px", textAlign: "center", borderRadius: 2 }}
      >
        <Typography
          variant="h5"
          sx={{ mb: 3, fontWeight: "bold", color: "#5B786F" }}
        >
          {/* Dịch: RÚT TIỀN TIẾT KIỆM */}
          WITHDRAW SAVINGS
        </Typography>

        {message && (
          <Alert severity={message.type} sx={{ mb: 2 }}>
            {message.text}
          </Alert>
        )}

        <TextField
          // Dịch: Nhập Mã Số Sổ
          label="Enter Passbook ID"
          variant="outlined"
          fullWidth
          value={maSo}
          onChange={(e) => setMaSo(e.target.value)}
          sx={{ mb: 3 }}
          type="number"
        />

        <Button
          variant="contained"
          fullWidth
          onClick={handleWithdraw}
          sx={{
            bgcolor: "#5B786F",
            fontSize: "16px",
            py: 1.5,
            "&:hover": { bgcolor: "#4a635b" },
          }}
        >
          {/* Dịch: XÁC NHẬN RÚT TIỀN */}
          CONFIRM WITHDRAWAL
        </Button>
      </Paper>
    </Box>
  );
};

export default Withdraw;
