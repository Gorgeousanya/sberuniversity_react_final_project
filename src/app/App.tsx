import './styles/normalize.css';
import './styles/index.css';
import { Outlet } from 'react-router-dom';
import { Header } from '../widgets/Header';
import { Sort } from '../shared/ui/Sort';
import { Footer } from '../widgets/Footer';

export const App = () => {
	return (
		<>
			<Header />
			<Sort />
			<Outlet />
			<Footer />
		</>
	);
};
