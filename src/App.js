import "./App.css";
import { Routes, Route } from "react-router-dom";
import Home from "./Home";
import Diploma from "./Diploma.jsx";
import Diplomas from "./Diplomas.jsx";
import Module from "./Module.jsx";
import Registration from "./Registration.jsx";
import Breadcrumbs from "./Breadcrumbs.jsx";

function App() {
	return (
		<div className="App">
			<Breadcrumbs />
			<Routes>
				<Route path="/" element={<Home />} />
				<Route path="/diplomas" element={<Diplomas />} />
				<Route path="/diploma/:code" element={<Diploma />} />
				<Route path="/diploma/:code/registration" element={<Registration />} />
				<Route path="/diploma/:code/:moduleCode" element={<Module />} />
			</Routes>
		</div>
	);
}

export default App;
