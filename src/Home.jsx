import { useNavigate } from "react-router-dom";

export default function Home() {
	const navigate = useNavigate();
	return (
		<div className="home-container">
			<h1>School of Infocomm</h1>
			<p style={{ fontSize: "1.2rem", maxWidth: "600px", margin: "0 auto" }}>
				Discover our wide range of diplomas designed to prepare you for the digital future.
			</p>
			<button 
				className="btn"
				onClick={() => navigate("/diplomas")}
			>
				View All Diplomas
			</button>
		</div>
	);
}
