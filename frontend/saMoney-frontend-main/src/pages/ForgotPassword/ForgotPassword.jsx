import forgot from './assets/forgot.svg';
import styles from './ForgotPassword.module.css';

const ForgotPassword = () => {
	return (
		<div className={styles.container}>
			<img src={forgot} alt="forgot" />
			<div className={styles.textSec}>
				<label>Forgot Password</label>
				<label>Email Address</label>
				<input type="email" className={styles.emailForgotPassword}/>
				<label className={styles.kindly}>Kindly enter the Email Address tied to your account, we would help you reset your password.</label>
				<button className={styles.recover}>Recover Password</button>
				<button className={styles.cancel}>Cancel</button>


			</div>
		</div>
	);
}

export default ForgotPassword