import mainPic from '../../../assets/undraw_finance_re_gnv2.svg'
import { FaHandHoldingUsd } from "react-icons/fa";
import { MdOutlinePersonSearch } from "react-icons/md";
import { IoPaperPlane } from "react-icons/io5";
import depositSlip from '../../../assets/deposit_slip.svg';
import happyImg from '../../../assets/undraw_happy_news_re_tsbd.svg';
import messageMan from '../../../assets/undraw_messenger_re_8bky.svg';
import open from '../../../assets/undraw_opened_re_i38e.svg';
import { Link } from '@mui/material';
import dataImg from '../../../assets/undraw_data_reports_706v.svg';
import locationImg from '../../../assets/undraw_location_search_re_ttoj.svg'
import styles from './EmployeeDashboard.module.css';
import { clsx } from 'clsx';
import { useRef } from 'react';
import { useNavigate } from 'react-router-dom';

const EmployeeDashboard = () => {
	const depositSlipRef = useRef();
	const takeNotesRef = useRef();
	const lookUpRef = useRef();
	const handleScroll = (theRef) => {
		theRef.current.scrollIntoView({behavior: 'auto'});
	}
	const navigate = useNavigate();
	return (
		<div className={styles.container}>
			<img className={styles.mainPic} src={mainPic} alt=""/>
			<span className={styles.welcome}>Welcome to saMoney</span>
			<div className={clsx(styles.navDiv, styles.subContainer)}>
				<span className={styles.nav} onClick={() => handleScroll(depositSlipRef)}>
					<span className={clsx(styles.navRoundedBtn, styles.plane)}>
						<IoPaperPlane className={styles.navIcon}/>
					</span>
					<span className={styles.navTitle}>Make a<br/>deposit slip</span>
				</span>
				
				<span className={styles.nav} onClick={() => handleScroll(takeNotesRef)}>
					<span className={clsx(styles.navRoundedBtn, styles.money)}>
						<FaHandHoldingUsd className={styles.navIcon}/>
					</span>
					<span className={styles.navTitle}>Take notes to record interest</span>
				</span>
				
				<span className={styles.nav} onClick={() => navigate('/customer-list')}>
					<span className={clsx(styles.navRoundedBtn, styles.search)}>
						<MdOutlinePersonSearch className={styles.navIcon}/>
					</span>
					<span className={styles.navTitle}>Look up customer list</span>
				</span>
				
			</div>

			<div className={clsx(styles.depositSlipSec, styles.subContainer)} ref={depositSlipRef}>
				<div className={styles.girlDiv}>
					<img src={depositSlip} alt="girl" />
				</div>

				<div className={styles.depositText}>
					<span className={styles.mainText}>Make a deposit slip</span>
					<span className={styles.subText}>Create deposit slips for customers</span>
					<Link href="/deposit-slip">Get Started</Link>
				</div>

			</div>

			<div className={clsx(styles.takeNotesSec, styles.subContainer)} ref={takeNotesRef}>
				<img className={styles.leftGirlImg} src={happyImg} alt="" />
				<div className={styles.takeNotesTextSec}>
					<span className={styles.takeNotesMain}>Take notes to <span>record interest</span></span>
					<span className={styles.takeNotesSub}>Make a note to record customer interest</span>
					<Link href="/record-interest">Get Started</Link>
				</div>

				<div className={styles.subImgSection}>
					<img className={styles.open} src={open} alt="" />
					<img className={styles.messenger} src={messageMan} alt="" />
				</div>
			</div>

			<div className={clsx(styles.lookUpSec, styles.subContainer)} ref={lookUpRef}>
				<span className={styles.lookUpMainText}>Take control of <br /> transaction information</span>
				<div className={styles.subSection}>
					<div className={styles.imgSec}>
						<img className={styles.data} src={dataImg} alt="" />
						<img className={styles.location} src={locationImg} alt="" />
					</div>

					<div className={styles.lookUpTextSec}>
						<span className={styles.lookUpSubText}>Search, track and control customer's <br /> saving book situation</span>
						<Link href="saving-list">Search</Link>
					</div>
				</div>
			</div>
		</div>
	)
}

export default EmployeeDashboard