import { Settings2, Trash2 } from "lucide-react";

export default function Inspector({ node, onClose, onUpdate, onDelete }) {
  if (!node)
    return (
      <aside className="inspector empty-inspector">
        <div className="empty-state">
          <Settings2 size={24} />
          <strong>Select a node</strong>
          <span>Node settings will appear here.</span>
        </div>
      </aside>
    );
  const Icon = node.data.icon;
  return (
    <aside className="inspector">
      <div className="inspector-header">
        <div>
          <div className="eyebrow">NODE SETTINGS</div>
          <h3>{node.data.title}</h3>
        </div>
        <button className="icon-button" onClick={onClose}>
          ×
        </button>
      </div>
      <div className="inspector-icon-row">
        <div className="large-node-icon" style={{ color: node.data.color }}>
          <Icon size={22} />
        </div>
        <div>
          <div className="inspector-node-title">{node.data.title}</div>
          <div className="muted">{node.data.subtitle}</div>
        </div>
      </div>
      <label className="field-label">Node name</label>
      <input
        className="field"
        value={node.data.title}
        onChange={(event) => onUpdate(node.id, { title: event.target.value })}
      />
      <label className="field-label">Description</label>
      <textarea
        className="field textarea"
        value={node.data.description}
        onChange={(event) =>
          onUpdate(node.id, { description: event.target.value })
        }
      />
      <div className="inspector-divider" />
      <div className="field-label">Configuration</div>
      <textarea
        className="field textarea config-editor"
        key={node.id}
        defaultValue={JSON.stringify(node.data.config || {}, null, 2)}
        onBlur={(event) => {
          try {
            onUpdate(node.id, { config: JSON.parse(event.target.value) });
          } catch {
            event.currentTarget.setCustomValidity(
              "Configuration must be valid JSON.",
            );
            event.currentTarget.reportValidity();
          }
        }}
        onInput={(event) => event.currentTarget.setCustomValidity("")}
        spellCheck="false"
      />
      <p className="config-help">
        Backend type: <code>{node.data.backendType}</code>. Use{" "}
        <code>{"{{input.message}}"}</code> and{" "}
        <code>{"{{nodes.nodeId.output}}"}</code> in values.
      </p>
      <button className="danger-button" onClick={() => onDelete(node.id)}>
        <Trash2 size={15} /> Delete node
      </button>
    </aside>
  );
}
