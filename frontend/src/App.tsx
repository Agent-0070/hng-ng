import { Routes, Route } from 'react-router-dom';
import Navbar from "./components/Navbar";
import Home from './pages/Home';
import Hiretalent from './pages/Hiretalent';
import Hnginternship from './pages/Hnginternship';
import Learn from './pages/Learn';
import Premium from './pages/Premium';
import Footer from "./components/Footer";
import Product from './pages/Product';
import Contact from './pages/Contact';
import ContactHiring from './pages/ContactHiring';
import ScrollToTop from './components/ScrollToTop';

function App() {
	return (
		<>
			<ScrollToTop />
			<Navbar />
			<Routes>
				<Route path="/" element={<Home />} />
				<Route path="/hiretalent" element={<Hiretalent />} />
				<Route path="/internship" element={<Hnginternship />} />
				<Route path="/learn" element={<Learn />} />
				<Route path="/premium" element={<Premium />} />
				<Route path="/contact" element={<Contact />} />
                <Route path="/product" element={<Product />} />
				<Route path="/contacthiring" element={<ContactHiring />} /> 
			</Routes>
			<Footer />
		</>
	);
}

export default App;