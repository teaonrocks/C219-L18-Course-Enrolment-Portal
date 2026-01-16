import { useNavigate } from "react-router-dom";
export default function ModuleListItem({ module, code }) {
	const navigate = useNavigate();
	return (
		<li
			key={module.code}
			onClick={() => navigate(`/diploma/${code}/${module.code}`)}
		>
			{module.code} - {module.name}
		</li>
	);
}
