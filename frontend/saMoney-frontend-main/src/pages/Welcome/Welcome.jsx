import styles from './Welcome.module.css';
import { clsx } from 'clsx';
import walkingMan from './assets/walking_man.svg'
import sittingGirl from './assets/sitting_girl.svg';
import cat from './assets/cat.svg';
import { IoBriefcase } from 'react-icons/io5';
import { RiEqualizerLine } from "react-icons/ri";
import { IoMdLock } from "react-icons/io";
import teamwork from './assets/teamwork.svg';
import peopleAndPhone from './assets/people_and_phone.svg';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Bar from './widgets/Bar.jsx';

const Welcome = () => {
	const [name, setName] = useState('');
	const [email, setEmail] = useState('');
	const [message, setMessage] = useState('');
	const [isChecked, setIsChecked] = useState(false)
	const submitHandler = e => {
		e.preventDefault();
	}



	const navigate = useNavigate();
	
	return (
		<div className={styles.container}>
			{/* <Bar /> */}
			<div className={clsx(styles.welcomeSec, styles.subContainer)}>
				<div className={styles.textSec}>
					<span>Welcome to <span>saMoney</span>. Start becoming an employee of the personal savings fund system today</span>
					<span className={styles.subText}>At saMoney, we believe in the power of personal savings. Become a part of us to reap great benefits.</span>
					<div>
						<button onClick={() => navigate("/signup")}>Get Started</button>
						<button>Learn More</button>
					</div>

				</div>
				<img className={styles.walkingMan} src={walkingMan} alt="walking man" />

			</div>
			
			<div className={clsx(styles.discoverSec, styles.subContainer)}>
				<img className={styles.sittingGirl} src={sittingGirl} alt="sitting girl" />
				<div className={styles.textSec}>
					<img src={cat} alt="cat" />
					<span className={styles.mainText}>Discover the Power of Personal Savings with <span>saMoney</span></span>
					<span className={styles.subText}>With <span>saMoney</span>'s personal savings book, you can easily track your customers' spending and savings, as well as conveniently perform operations with them.</span>
				</div>
			</div>


			<div className={clsx(styles.keysSec, styles.subContainer)}>
				<div>
					<IoBriefcase className={clsx(styles.icon)}/>
					<span className={clsx(styles.mainText)}>Key Features</span>
					<span className={styles.subText}>Enjoy the security, ease of use, and customizable options of the saMoney savings book.</span>
				</div>
				<div>
					<RiEqualizerLine className={styles.icon}/>
					<span className={styles.mainText}>Customizable Options</span>
					<span className={styles.subText}>With saMoney, you can trust that your customers' personal savings are safe and the platform is easy to use.</span>
				</div>
				<div>
					<IoMdLock className={styles.icon}/>
					<span className={styles.mainText}>Secure and Easy to Use </span>
					<span className={styles.subText}>Personalize your customers' saMoney savings books with customizable options to suit their needs.</span>
				</div>
				
			</div>


			<div className={clsx(styles.startSec, styles.subContainer)}>
				<span className={styles.mainText}>Start becoming a part of <span>saMoney</span></span>
				<div className={styles.subSec}>
					<img src={teamwork} alt="teamwork"/>
					<div className={styles.textBtnSec}>
						<span>Discover the power of personal savings and achieve your work goals.</span>
						<div className={styles.btnSec}>
							<button>Get started</button>
							<button>Sign in</button>
						</div>
					</div>
					<img src={peopleAndPhone} alt="people and phone"/>
				</div>
			</div>

			<div className={clsx(styles.connectSec, styles.subContainer)}>
				<span>Connect</span>
				<span>Get in Touch</span>
				<span>Have any questions or want to get started with saMoney?</span>
				<form>
					<input value={name} onChange={e => setName(e.target.value)} type="text" placeholder="Name" />
					<input value={email} onChange={e => setEmail(e.target.value)} type="email" placeholder="Email" />
					<textarea value={message} onChange={e => setMessage(e.target.value)} type="text" placeholder="Message" />
					<div className={styles.terms}>
						<input
							type="checkbox"
							className={styles.checkbox}
							checked={isChecked}
							onChange={() => setIsChecked(!isChecked)}
						/>
						<label className={styles.agree}>I agree to the Terms</label>
					</div>
	  				<button type="submit" onClick={submitHandler}>Submit</button>
				</form>

			</div>

		</div>
	);
}

export default Welcome