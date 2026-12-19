"use client";

import { useState } from "react";

export default function RoleExplorer({ copy, portal }) {
  const [role, setRole] = useState("teacher");
  const active = portal.roles[role];

  return (
    <div className="explorer">
      <div className="role">
        <p>{copy.pickRole}</p>
        <div className="choices" role="group" aria-label={copy.pickRole}>
          {Object.keys(portal.roles).map((id) => (
            <button
              key={id}
              type="button"
              aria-pressed={id === role}
              onClick={() => setRole(id)}
            >
              {copy.roles[id].label}
            </button>
          ))}
        </div>
        <p aria-live="polite">{copy.roles[role].text}</p>
        <noscript>
          <dl>
            {Object.entries(copy.roles).map(([id, { label, text }]) => (
              <div key={id}>
                <dt>{label}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        </noscript>
        <p className="school-note">
          <span>{copy.used}</span>
          <span>{copy.private}</span>
        </p>
      </div>
      <ul className="modules">
        {portal.modules.map((id) => (
          <li key={id} data-active={active.includes(id)}>{copy.modules[id]}</li>
        ))}
      </ul>
    </div>
  );
}
