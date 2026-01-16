import { useLocation, Link } from "react-router-dom";
import diplomas from "./diploma.json";

export default function Breadcrumbs() {
  const location = useLocation();
  const pathnames = location.pathname.split("/").filter((x) => x);

  if (pathnames.length === 0) {
    return null;
  }

  return (
    <nav aria-label="breadcrumb" className="container" style={{ paddingBottom: 0, paddingTop: "1rem" }}>
      <ol className="breadcrumb">
        <li className="breadcrumb-item">
          <Link to="/">Home</Link>
        </li>
        {pathnames.map((value, index) => {
          const to = `/${pathnames.slice(0, index + 1).join("/")}`;
          const isLast = index === pathnames.length - 1;

          let name = value;
          let linkTo = to;

          // Map "diploma" segment to "Diplomas" and redirect link
          if (value === "diploma") {
            name = "Diplomas";
            linkTo = "/diplomas";
          } 
          // Check if it's a diploma code (preceded by 'diploma')
          else if (index > 0 && pathnames[index - 1] === "diploma") {
            const diploma = diplomas.find(d => d.code === value);
            if (diploma) {
              name = diploma.name;
            }
          }
          // Check if it's a module code (preceded by diploma code)
          else if (index > 1 && pathnames[index - 2] === "diploma") {
            if (value === "registration") {
              name = "Registration";
            } else {
              const diplomaCode = pathnames[index - 1];
              const diploma = diplomas.find(d => d.code === diplomaCode);
              if (diploma) {
                const module = diploma.modules.find(m => m.code === value);
                if (module) {
                  name = `${module.code} - ${module.name}`;
                }
              }
            }
          }
          // Handle /diplomas route
          else if (value === "diplomas") {
             name = "Diplomas";
          }

          return isLast ? (
            <li key={to} className="breadcrumb-item active" aria-current="page">
              {name}
            </li>
          ) : (
            <li key={to} className="breadcrumb-item">
              <Link to={linkTo}>{name}</Link>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
