import diplomas from "./diploma.json";
import { useNavigate } from "react-router-dom";

export default function Diplomas() {
	const navigate = useNavigate();

	const faqs = [
		{
			question: "How do I apply for a diploma?",
			answer:
				"You can apply through the annual Joint Admissions Exercise (JAE) or the Early Admissions Exercise (EAE). Visit our admissions page for more details.",
		},
		{
			question: "What are the minimum entry requirements?",
			answer:
				"Entry requirements vary by diploma. Generally, you need a good O-Level aggregate score including English, Mathematics, and relevant subjects.",
		},
		{
			question: "Can I further my studies after the diploma?",
			answer:
				"Yes! Many of our graduates go on to pursue degrees at local and overseas universities, often with advanced standing.",
		},
		{
			question: "Are there internship opportunities?",
			answer:
				"All our diplomas include an Industry Immersion Programme (internship) to give you real-world work experience.",
		},
	];

	return (
		<div className="container">
			<h1>Diplomas</h1>
			<ul className="diploma-list">
				{diplomas.map((diploma) => (
					<li
						key={diploma.code}
						className="diploma-card"
						onClick={() => navigate(`/diploma/${diploma.code}`)}
					>
						<div className="diploma-code">{diploma.code}</div>
						<h3>{diploma.name}</h3>
					</li>
				))}
			</ul>

			<div className="faq-section">
				<h2>Frequently Asked Questions</h2>
				<div className="faq-list">
					{faqs.map((faq, index) => (
						<div key={index} className="faq-item">
							<div className="faq-question">{faq.question}</div>
							<p className="faq-answer">{faq.answer}</p>
						</div>
					))}
				</div>
			</div>
		</div>
	);
}
