import { useParams } from "react-router-dom";
import diplomas from "./diploma.json";
import { useNavigate } from "react-router-dom";
import ModuleCategory from "./ModuleCategory";

export default function Diploma() {
	const { code } = useParams();
	const navigate = useNavigate();
	const diploma = diplomas.find((diploma) => diploma.code === code);
	if (!diploma) {
		return <div>Diploma not found</div>;
	}
	return (
		<div className="container">
			<button
				className="btn"
				style={{
					marginBottom: "1rem",
					padding: "0.5rem 0",
					background: "none",
					color: "var(--primary-color)",
					textAlign: "left",
				}}
				onClick={() => navigate("/diplomas")}
			>
				&larr; Back to Diplomas
			</button>
			<header className="diploma-header">
				<h1>{diploma.name}</h1>
				<p className="subtitle">{diploma.description}</p>
				<button
					className="btn btn-primary"
					onClick={() => navigate(`/diploma/${code}/registration`)}
				>
					Register for this Diploma
				</button>
			</header>

			<div className="modules-section">
				<h2>Curriculum</h2>
				<div className="modules-grid">
					<ModuleCategory
						diploma={diploma}
						type="General"
						code={code}
						title="General Modules"
					/>
					<ModuleCategory
						diploma={diploma}
						type="Discipline"
						code={code}
						title="Discipline Modules"
					/>
					<ModuleCategory
						diploma={diploma}
						type="Major"
						code={code}
						title="Major Modules"
					/>
					<ModuleCategory
						diploma={diploma}
						type="Industry Orientation"
						code={code}
						title="Industry Orientation"
					/>
				</div>
			</div>
		</div>
	);
}
