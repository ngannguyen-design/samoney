import standingGirl from './assets/standing_girl.svg';
import styles from './SignUp.module.css';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { useSignup } from '../../hooks/useSignup';
import '../../index.css';

const SignUp = () => {
	const [hotennv, setHotennv] = useState('');
	const [email, setEmail] = useState('');
	const [sdt, setSdt] = useState('');
	const [matkhau, setMatkhau] = useState('');
	const { signup, isLoading, error } = useSignup();
	const signupHandler = async e => {
		e.preventDefault();
		// console.log(hotennv, email, sdt, matkhau);
		await signup(hotennv, email, matkhau, sdt, 'none');
	}

	
	return (
		<div className={styles.container}>
			<img src={standingGirl} alt="standing girl" />
			<form>
				<span className={styles.title}>Fill in personal information</span>
				<label>Full Name</label>
				<input type="text" value={hotennv} onChange={e => setHotennv(e.target.value)}/>
				<label>Email Address</label>
				<input type="email" value={email} onChange={e => setEmail(e.target.value)}/>
				<label>Phone Number</label>
				<input type="text" value={sdt} onChange={e => setSdt(e.target.value)}/>
				<label>Password</label>
				<input type="password" value={matkhau} onChange={e => setMatkhau(e.target.value)}/>
				<label>Confirm Password</label>
				<input type="password" />
				<button disabled={isLoading} onClick={signupHandler} type='submit'>Get employee accounts</button>
				{error && <div className="error">{error}</div>}
				<span className={styles.loginText}>Already have an employee account? <Link to="/signin">Login</Link></span>
			</form>


		</div>
	);
}

export default SignUp;




