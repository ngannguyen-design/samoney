// import catImage from '../../assets/undraw_cat_epte.svg';
// import { useAuthContext } from '../../hooks/useAuthContext';

// import MoreMenu from './MoreMenu';
// import styles from './Navbar.module.css';
// import { Box, Link } from '@mui/material';
// import { clsx } from 'clsx';

// const Navbar = () => {
// 	const { user } = useAuthContext();

// 	return (
// 		<Box className={styles.container}>
// 			<Link className={styles.saMoney} href="/">
// 				<img src={catImage} alt="cat"/>
// 				<span className={styles.saMoneyTitle}>sa<span className={styles.moneyTitle}>Money</span></span>
// 			</Link>
// 			<Link className={clsx(styles.nav, styles.subNav)} href="/">Home</Link>
// 			<Link className={clsx(styles.nav, styles.subNav)} href="/">About us</Link>
// 			<MoreMenu title="More" className={clsx(styles.nav, styles.subNav)}/>
// 			{!user && <Link className={clsx(styles.nav, styles.navBtn, styles.getStartedBtn)} href="/signin">Get started</Link>}
// 			{!user && <Link className={clsx(styles.nav, styles.navBtn, styles.signInBtn)} href="/signin">Sign in</Link>}
// 			{user && <MoreMenu title="Account" className={clsx(styles.nav, styles.subNav)}/>}
// 		</Box>
// 	);
// }

// export default Navbar

import catImage from "../../assets/undraw_cat_epte.svg";
import { useAuthContext } from "../../hooks/useAuthContext";

import MoreMenu from "./MoreMenu";
import styles from "./Navbar.module.css";
import { Box, Link } from "@mui/material";
import { clsx } from "clsx";

const Navbar = () => {
  const { user } = useAuthContext();

  return (
    <Box className={styles.container}>
      {/* Logo */}
      <Link className={styles.saMoney} href="/">
        <img src={catImage} alt="cat" />
        <span className={styles.saMoneyTitle}>
          sa<span className={styles.moneyTitle}>Money</span>
        </span>
      </Link>

      {/* Menu chung */}
      <Link className={clsx(styles.nav, styles.subNav)} href="/">
        Home
      </Link>
      <Link className={clsx(styles.nav, styles.subNav)} href="/">
        About us
      </Link>
      <MoreMenu title="More" className={clsx(styles.nav, styles.subNav)} />

      {/* Chưa đăng nhập */}
      {!user && (
        <Link
          className={clsx(styles.nav, styles.navBtn, styles.getStartedBtn)}
          href="/signin"
        >
          Get started
        </Link>
      )}
      {!user && (
        <Link
          className={clsx(styles.nav, styles.navBtn, styles.signInBtn)}
          href="/signin"
        >
          Sign in
        </Link>
      )}

      {/* 👇 1. MENU ACCOUNT (Đưa lên trước) 👇 */}
      {user && (
        <MoreMenu title="Account" className={clsx(styles.nav, styles.subNav)} />
      )}

      {/* 👇 2. NÚT RÚT TIỀN (Đưa xuống cuối cùng) 👇 */}
      {user && (
        <Link
          className={clsx(styles.nav, styles.subNav)}
          href="/withdraw"
          sx={{
            fontWeight: "bold",
            color: "#5B786F !important",
            border: "2px solid #5B786F",
            borderRadius: "25px",
            padding: "6px 20px",
            transition: "0.3s",
            textDecoration: "none",

            // 👇 SỬA DÒNG NÀY: Đổi marginRight thành marginLeft để cách nút Account ra
            marginLeft: "15px",

            "&:hover": {
              backgroundColor: "#5B786F",
              color: "white !important",
            },
          }}
        >
          Withdraw Savings
        </Link>
      )}
    </Box>
  );
};

export default Navbar;
