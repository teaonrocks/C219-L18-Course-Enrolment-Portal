import { useParams } from "react-router-dom";
import diplomas from "./diploma.json";
import ModuleCategory from "./ModuleCategory";
import { useNavigate } from "react-router-dom";

export default function Module() {
	const { code, moduleCode } = useParams();
	const navigate = useNavigate();
	const diploma = diplomas.find((diploma) => diploma.code === code);
	const module = diploma.modules.find((m) => m.code === moduleCode);
	
	if (!module) {
		return <div className="container">Module not found</div>;
	}
	
	return (
		<div className="container">
			<button 
				className="btn" 
				style={{ marginBottom: "1rem", padding: "0.5rem 0", background: "none", color: "var(--primary-color)", textAlign: "left" }}
				onClick={() => navigate(`/diploma/${code}`)}
			>
				&larr; Back to Diploma
			</button>
			
			<header className="diploma-header" style={{ marginBottom: "2rem" }}>
				<h1>{module.name}</h1>
				<p className="subtitle">{module.description}</p>
			</header>

			<div className="modules-section">
				<ModuleCategory 
					diploma={diploma} 
					type={module.type} 
					code={code} 
					title={`Other ${module.type} Modules in ${diploma.name}`} 
				/>
			</div>
		</div>
	);
}
