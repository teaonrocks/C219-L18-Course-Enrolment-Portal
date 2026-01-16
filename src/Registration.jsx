import { useParams } from "react-router-dom";
import diplomas from "./diploma.json";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Registration() {
	const [name, setName] = useState("");
	const [email, setEmail] = useState("");
	const { code } = useParams();
	const navigate = useNavigate();
	const diploma = diplomas.find((diploma) => diploma.code === code);
	
	if (!diploma) {
		return <div className="container">Diploma not found</div>;
	}

	function handleSubmit(e) {
		e.preventDefault();
		if (!name || !email) {
			alert("Please fill in all fields");
			return;
		}
		if (!email.includes("@")) {
			alert("Please enter a valid email");
			return;
		}
		alert(
			`Registration for ${diploma.name} successful for ${name} with email ${email}`
		);
		navigate(`/diploma/${code}`);
	}

	return (
		<div className="container">
			<div className="form-card">
				<h1 style={{ textAlign: "center" }}>Registration</h1>
				<p style={{ textAlign: "center", marginBottom: "2rem", color: "var(--text-light)" }}>
					Registering for: <strong>{diploma.name}</strong>
				</p>

				<form onSubmit={handleSubmit}>
					<label htmlFor="name">Full Name</label>
					<input
						id="name"
						type="text"
						value={name}
						onChange={(e) => setName(e.target.value)}
						placeholder="Enter your full name"
					/>
					
					<label htmlFor="email">Email Address</label>
					<input
						id="email"
						type="email"
						value={email}
						onChange={(e) => setEmail(e.target.value)}
						placeholder="Enter your email"
					/>
					
					<button type="submit" className="btn btn-primary" style={{ marginTop: "1rem" }}>
						Confirm Registration
					</button>
					<button 
						type="button" 
						className="btn" 
						style={{ marginTop: "1rem", backgroundColor: "transparent", border: "1px solid #ccc", color: "#666" }}
						onClick={() => navigate(-1)}
					>
						Cancel
					</button>
				</form>
			</div>
		</div>
	);
}
