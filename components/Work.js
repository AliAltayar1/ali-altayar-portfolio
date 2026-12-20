import Image from "next/image";
import { asas, selectedProjects } from "@/lib/projects";
import RoleExplorer from "./RoleExplorer";
import Screenshot from "./Screenshot";
import { Icon } from "./Icon";

function ProjectStops({ side, last = false }) {
  return (
    <>
      <span data-stop className={side}><span className="dot" /></span>
      {!last && <span data-stop className={`${side} exit`} />}
    </>
  );
}

function HakimMark() {
  return (
    <svg aria-hidden="true" width="46" height="53" viewBox="0 0 120 138">
      <path
        fill="var(--color-teal)"
        transform="translate(-40,-38)"
        d="M40 80C40 52 56 38 72 38C84 38 88 46 88 58L88 90Q88 96 94 96L106 96Q112 96 112 90L112 58C112 46 116 38 128 38C144 38 160 52 160 80C160 102 153 120 149 140C145 160 141 176 132 176C123 176 121 162 118 148C115 134 111 124 100 124C89 124 85 134 82 148C79 162 77 176 68 176C59 176 55 160 51 140C47 120 40 102 40 80Z"
      />
    </svg>
  );
}

function Stack({ items }) {
  return <p className="stack" dir="ltr" lang="en">{items.join(", ")}</p>;
}

function HakimDetails({ project, copy }) {
  return (
    <div className="details">
      <h3>{copy.featuresTitle}</h3>
      <dl className="features">
        {copy.features.map(([title, text]) => (
          <div key={title}>
            <dt>{title}</dt>
            <dd>{text}</dd>
          </div>
        ))}
      </dl>
      <div className="gallery">
        {project.shots.map(({ id, ...image }) => (
          <figure key={id}>
            <Image
              {...image}
              alt={copy.shots[id].alt}
              sizes="(max-width: 700px) 88vw, (max-width: 1400px) 30vw, 400px"
            />
            <figcaption>{copy.shots[id].caption}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

function SelectedProject({ project, copy, imageFirst, last }) {
  const isHakim = project.id === "al-hakim";
  // Two columns plus the 64px gap must fit inside the 88vw content area.
  const singleColumnMax = project.id === "menuora" ? 845 : 1027;
  const screenshot = (
    <Screenshot>
      <Image
        {...project.image}
        alt={copy.alt}
        style={{ aspectRatio: `${project.image.width} / ${project.image.height}` }}
        sizes={`(max-width: 400px) calc(100vw - 48px), (max-width: ${singleColumnMax}px) 88vw, (max-width: 1333px) calc(44vw - 32px), (max-width: 1400px) calc(50vw - 112px), 588px`}
      />
    </Screenshot>
  );

  return (
    <article className="selected" id={project.id}>
      <ProjectStops side={imageFirst ? "start" : "end"} last={last} />
      {imageFirst && screenshot}
      <div className="summary">
        <h2>{isHakim && <HakimMark />}{copy.name}</h2>
        <p>{copy.text}</p>
        {copy.points && (
          <ul className="points">
            {copy.points.map((point) => <li key={point}>{point}</li>)}
          </ul>
        )}
        <Stack items={project.stack} />
        {project.href && <a href={project.href}>{copy.link}</a>}
        {project.instagram && (
          <a className="with-icon" href={project.instagram}>
            <Icon name="instagram" />{copy.instagram}
          </a>
        )}
      </div>
      {!imageFirst && screenshot}
      {project.chart && (
        <figure className="chart">
          <Image
            {...project.chart}
            alt={copy.chartAlt}
            style={{ aspectRatio: `${project.chart.width} / ${project.chart.height}` }}
            sizes="(max-width: 400px) calc(100vw - 76px), (max-width: 466px) calc(88vw - 28px), (max-width: 1333px) 82vw, (max-width: 1400px) calc(100vw - 240px), 1160px"
          />
          <figcaption>{copy.chart}</figcaption>
        </figure>
      )}
      {project.shots && <HakimDetails project={project} copy={copy} />}
      {project.dashboard && (
        <div className="wide">
          <Image
            {...project.dashboard}
            alt={copy.dashboardAlt}
            sizes="(max-width: 1400px) 88vw, 1240px"
          />
        </div>
      )}
    </article>
  );
}

export default function Work({ flagship, selected }) {
  return (
    <section id="work">
      <div className="wrap">
        <article className="flagship">
          <ProjectStops side="end" />
          <div className="overview">
            <h2>{flagship.name}</h2>
            <div>
              <p>{flagship.text}</p>
              <Stack items={asas.stack} />
            </div>
          </div>
          <RoleExplorer copy={flagship} portal={asas} />
        </article>
        {selectedProjects.map((project, index) => (
          <SelectedProject
            key={project.id}
            project={project}
            copy={selected[project.id]}
            imageFirst={index % 2 === 0}
            last={index === selectedProjects.length - 1}
          />
        ))}
      </div>
    </section>
  );
}
