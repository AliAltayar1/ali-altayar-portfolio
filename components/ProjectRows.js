"use client";

import Image from "next/image";
import { useState } from "react";
import { projectIndex } from "@/lib/projects";

export default function ProjectRows({ projects, link, builtWith }) {
  const [expanded, setExpanded] = useState(projectIndex[0].id);

  return projectIndex.map(({ id, href, image, stack }) => {
    const { name, kind, text, points, alt } = projects[id];
    const open = expanded === id;
    return (
      <div key={id} className="row">
        <h3>
          <button
            type="button"
            aria-expanded={open}
            aria-controls={id}
            onClick={() => setExpanded(open ? null : id)}
          >
            <span className="row-name">{name}</span>
            <span className="kind">{kind}</span>
            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 22 22" fill="none"
              stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 8l7 7 7-7" />
            </svg>
          </button>
        </h3>
        <div className="fold" id={id} data-open={open}>
          <div>
            <div className="detail" data-pictured={Boolean(image)}>
              <div>
                <p>{text}</p>
                {points && (
                  <ul className="points">
                    {points.map((point) => <li key={point}>{point}</li>)}
                  </ul>
                )}
                <p className="built"><strong>{builtWith}</strong> <span dir="ltr" lang="en">{stack.join(", ")}</span></p>
                {href && <a href={href}>{link}</a>}
              </div>
              {image && <Image {...image} alt={alt} sizes="(max-width: 860px) 88vw, 600px" />}
            </div>
          </div>
        </div>
      </div>
    );
  });
}
