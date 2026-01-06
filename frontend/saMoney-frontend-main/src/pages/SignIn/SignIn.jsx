import { Link } from 'react-router-dom';
import standingGuy from './assets/standing_guy.svg';
import styles from './SignIn.module.css';
import { Divider } from '@mui/material';
import { useState } from 'react';
import { useSignin } from '../../hooks/useSignin';

const SignIn = () => {

	const [email, setEmail] = useState('');
	const [matkhau, setMatkhau] = useState('');
	const { signin, isLoading, error } = useSignin();
	const signinHandle = async e => {
		e.preventDefault();
		await signin(email, matkhau);
	}

	return (
		<div className={styles.container}>
			<form>
				<span>Welcome back!</span>
				<input value={email} onChange={e => setEmail(e.target.value)}/>
				<label className={styles.passwordLabel}>Password</label>
				<input value={matkhau} onChange={e => setMatkhau(e.target.value)} type="password"/>
				{error && <div className={styles.error}>{error}</div>}	
				<div>
					<input type="checkbox" />
					<span>Remember Me</span>
				</div>
				<label className={styles.someText}>You don't have to login again the next time you come here</label>
				<button onClick={signinHandle} className={styles.loginButton}>Login</button>
				<Link className={styles.forgotText}>Forgot Password?</Link>
				<span className={styles.divider}/>
				<span className={styles.dontHave}>Don't have an account? <Link to='/signup'>Sign up</Link></span>
			</form>
			<img src={standingGuy} alt="standing guy" />
		</div>
	);
}

export default SignIn