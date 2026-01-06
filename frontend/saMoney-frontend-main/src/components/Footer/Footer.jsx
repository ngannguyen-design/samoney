import styles from "./Footer.module.css";
import catImage from "../../assets/undraw_cat_epte.svg";
import { Grid, Typography, TextField, Button, Box } from "@mui/material";
import FacebookRoundedIcon from "@mui/icons-material/FacebookRounded";
import InstagramIcon from "@mui/icons-material/Instagram";
import XIcon from "@mui/icons-material/X";
import { clsx } from "clsx";
import { useState } from "react";
const Footer = () => {
  const [email, setEmail] = useState("");
  const clickHandler = (e) => {
    e.preventDefault();
    console.log(email);
    setEmail("");
  };
  return (
    <div className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.subContainer}>
          <img src={catImage} alt="cat" />
          <label className={styles.topLabel}>
            Join our newsletter to stay up to date on features and releases.
          </label>
          <form>
            <input />
            <button>Subcribe</button>
          </form>

          <label className={styles.bottomLabel}>
            By subscribing you agree to with our Privacy Policy and provide
            consent to receive <br /> updates from our company.
          </label>
        </div>

        <div className={styles.subContainer}>
          <div className={styles.subSection}>
            <h6>EXPLORE</h6>
            <span>Key Features</span>
            <span>Customizable Options</span>
            <span>Secure and Easy to Use </span>
            <span>Get started</span>
          </div>
          <div className={styles.subSection}>
            <h6>MORE</h6>
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
            <span>Cookies Settings </span>
          </div>
          <div className={styles.subSection}>
            <h6>FOLLOW US</h6>
            <span className={styles.iconGroup}>
              <FacebookRoundedIcon className={styles.icon} />
              Facebook
            </span>
            <span className={styles.iconGroup}>
              <InstagramIcon className={styles.icon} />
              Instagram
            </span>
            <span className={styles.iconGroup}>
              <XIcon className={styles.icon} />X
            </span>
          </div>
        </div>
      </div>
      <span>© 2025 saMoney. All rights reserved.</span>
    </div>
  );
};

export default Footer;
