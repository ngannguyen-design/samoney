import { useAuthContext } from '../../hooks/useAuthContext';
import EmployeeDashboard from './EmployeeDashboard/EmployeeDashboard.jsx';
import AccountantDashboard from './AccountantDashboard/AccountantDashboard.jsx';
import AdminDashboard from './AdminDashboard/AdminDashboard.jsx';
import ManagerDashboard from './ManagerDashboard/ManagerDashboard.jsx';
import styles from './Dashboard.module.css'

const Dashboard = () => {
	const { user } = useAuthContext();
	return (
		<div className={styles.container}>
			{user && user.phanquyen === 'employee' && <EmployeeDashboard />}
			{user && user.phanquyen === 'manager' && <ManagerDashboard />}
			{user && user.phanquyen === 'accountant' && <AccountantDashboard />}
			{user && user.phanquyen === 'admin' && <AdminDashboard />}
		</div>
	);
}

export default Dashboard