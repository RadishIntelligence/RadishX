import { Button, Card, DescriptionList, StatusBadge, Tag } from "@radishintelligence/radish-ui-react";

import type { ProjectRouteId } from "../app/routes";
import { ProjectHeroArt } from "../components/project/ProjectHeroArt";
import { ArrowLeftIcon, ArrowUpRightIcon } from "../components/ui/Icons";
import { RouteLink } from "../components/ui/RouteLink";
import { statusTone } from "../components/ui/statusTone";
import { projectById, projects } from "../data/projects";

type ProjectPageProps = {
  projectId: ProjectRouteId;
};

type DetailAction = {
  label: string;
  href: string;
  primary?: boolean;
};

function externalHref(href: string) {
  return href.replace(/^https?:\/\//, "");
}

function ProjectName({ name }: { name: string }) {
  if (name.startsWith("Radish") && name.length > "Radish".length) {
    return (
      <>
        Radish
        <wbr />
        {name.slice("Radish".length)}
      </>
    );
  }
  return <>{name}</>;
}

export function ProjectPage({ projectId }: ProjectPageProps) {
  const project = projectById[projectId];
  const projectIndex = projects.findIndex((item) => item.id === projectId);
  const related = Array.from({ length: 4 }, (_, offset) => projects[(projectIndex + offset + 1) % projects.length]);
  const webLink = project.links.find((link) => link.href.includes("radishx.com"));
  const primaryLink = webLink ?? project.links[0];
  const docsLink = project.documentation[0];
  const secondaryLinks = project.links.filter((link) => link !== primaryLink);
  const actions: DetailAction[] = [];

  if (primaryLink) {
    actions.push({ label: primaryLink.label, href: primaryLink.href, primary: true });
  }
  if (docsLink) {
    actions.push({ label: "阅读文档", href: docsLink.href });
  }
  for (const link of secondaryLinks) {
    if (actions.length >= 3) break;
    actions.push({ label: link.label, href: link.href });
  }

  const exploreName = project.id === "radish" ? "Radish" : project.shortName;

  const metaItems = [
    {
      label: "状态",
      value: <StatusBadge tone={statusTone(project.status)}>{project.status}</StatusBadge>,
    },
    {
      label: "当前阶段",
      value: project.stage,
    },
    {
      label: "Web 入口",
      value: project.domain ? <code>{project.domain.name}</code> : "暂无公开站点",
    },
  ];

  return (
    <div className="project-page">
      <section className="project-hero">
        <div className="rx-container project-hero__grid">
          <div className="project-hero__copy">
            <RouteLink className="project-back" to="/#collection">
              <ArrowLeftIcon size={14} />
              全部项目
            </RouteLink>
            <p className="rx-eyebrow">{project.orbitLabel}</p>
            <h1 className="project-hero__title">
              <ProjectName name={project.name} />
            </h1>
            <p className="project-hero__tagline">{project.tagline}</p>
            <p className="project-hero__summary">{project.summary}</p>
            <div className="project-chips" aria-label={`${project.name} 标签`}>
              {project.chips.map((chip) => (
                <Tag key={chip}>{chip}</Tag>
              ))}
            </div>
            <div className="project-actions">
              {actions.map((action) => (
                <Button key={`${action.label}-${action.href}`} asChild variant={action.primary ? "primary" : "secondary"}>
                  <a
                    href={action.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.name} ${action.label}`}
                  >
                    {action.label}
                    <ArrowUpRightIcon size={15} />
                  </a>
                </Button>
              ))}
            </div>
          </div>

          <div className="project-hero__visual">
            <ProjectHeroArt project={project} />
          </div>
        </div>
      </section>

      <section className="rx-section rx-section--surface" id="focus">
        <div className="rx-container">
          <div className="project-info-grid">
            <Card padding="md" className="project-info-card">
              <p className="rx-eyebrow">Focus</p>
              <h2 className="project-info-card__title">{project.role}</h2>
              <ol className="project-capability-list">
                {project.capabilities.map((capability, index) => (
                  <li key={capability}>
                    <span className="project-capability-list__index">{String(index + 1).padStart(2, "0")}</span>
                    <span>{capability}</span>
                  </li>
                ))}
              </ol>
            </Card>

            <Card padding="md" className="project-info-card" id="status">
              <p className="rx-eyebrow">Current state</p>
              <h2 className="project-info-card__title">状态与进展</h2>
              <DescriptionList items={metaItems} className="project-meta-list" />
              <ul className="project-signals">
                {project.signals.map((signal) => (
                  <li key={signal}>{signal}</li>
                ))}
              </ul>
            </Card>
          </div>
        </div>
      </section>

      <section className="rx-section" id="explore">
        <div className="rx-container">
          <header className="rx-section-head">
            <div className="rx-section-head__copy">
              <p className="rx-eyebrow">Explore</p>
              <h2 className="rx-section-title">继续探索 {exploreName}</h2>
            </div>
          </header>
          <div className="project-link-grid">
            {project.documentation.map((doc) => (
              <Card asChild key={doc.href} padding="md" className="project-link-card rx-card-link">
                <a href={doc.href} target="_blank" rel="noopener noreferrer">
                  <div className="project-link-card__top">
                    <span className="project-link-card__label">{doc.label}</span>
                    <ArrowUpRightIcon size={15} />
                  </div>
                  <strong>{doc.description}</strong>
                </a>
              </Card>
            ))}
            {project.links.map((link) => (
              <Card asChild key={`${link.label}-${link.href}`} padding="md" className="project-link-card rx-card-link">
                <a href={link.href} target="_blank" rel="noopener noreferrer">
                  <div className="project-link-card__top">
                    <span className="project-link-card__label">{link.label}</span>
                    <ArrowUpRightIcon size={15} />
                  </div>
                  <strong>{externalHref(link.href)}</strong>
                </a>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="rx-section rx-section--surface">
        <div className="rx-container">
          <header className="rx-section-head">
            <div className="rx-section-head__copy">
              <p className="rx-eyebrow">Continue</p>
              <h2 className="rx-section-title">继续浏览</h2>
            </div>
            <Button asChild size="sm" variant="ghost">
              <RouteLink to="/#collection">
                全部 {projects.length} 个项目
                <ArrowUpRightIcon size={14} />
              </RouteLink>
            </Button>
          </header>
          <div className="project-related-grid">
            {related.map((item) => (
              <Card asChild key={item.id} padding="md" className="project-related-card rx-card-link">
                <RouteLink to={item.path}>
                  <span className="project-related-card__meta">{item.orbitLabel}</span>
                  <strong>{item.name}</strong>
                  <p>{item.tagline}</p>
                  <div className="project-related-card__status">
                    <StatusBadge tone={statusTone(item.status)}>{item.status}</StatusBadge>
                  </div>
                </RouteLink>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
