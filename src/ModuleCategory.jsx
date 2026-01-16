import ModuleListItem from "./ModuleListItem";

export default function ModuleCategory({ diploma, type, code, title }) {
  const filteredModules = diploma.modules.filter(
    (module) => module.type === type
  );

  if (filteredModules.length === 0) return null;

  return (
    <div className="module-category">
      <h3>{title}</h3>
      <ul className="module-list">
        {filteredModules.map((module) => (
          <ModuleListItem key={module.code} module={module} code={code} />
        ))}
      </ul>
    </div>
  );
}
