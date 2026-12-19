import { useState } from "react";
import { Button, Card, StatusBadge, Tabs, TabsContent, TabsList, Tag } from "@radishintelligence/radish-ui-react";

import type { ProjectRouteId } from "../../app/routes";
import { featuredProjects, homeCategories } from "../../data/homeShowcase";
import { projectById, projects } from "../../data/projects";
import { ArrowDownIcon, ArrowUpRightIcon } from "../ui/Icons";
import { RouteLink } from "../ui/RouteLink";
import { statusTone } from "../ui/statusTone";
import { FeaturedArt } from "../shared/ProjectArtwork";

export function HomeHero() {
  const [activeId, setActiveId] = useState<ProjectRouteId>(featuredProjects[0].id);
  const activeProject = projectById[activeId];

  return (
    <section className="home-hero" aria-labelledby="home-title">
      <div className="rx-container home-hero__grid">
        <div className="home-hero__copy">
          <div className="home-hero__badges">
            <StatusBadge tone="info">RadishX · {projects.length} 个独立项目</StatusBadge>
          </div>
          <h1 id="home-title" className="home-hero__title">
            RadishX
          </h1>
          <p className="home-hero__statement">把好奇心，做成作品。</p>
          <p className="home-hero__intro">
            从中文输入到异星工厂，探索社区、创作、工程工具与基础技术的更多可能。
          </p>
          <div className="home-hero__actions">
            <Button asChild className="rx-hero-btn">
              <RouteLink to="/#collection">
                浏览全部项目
                <ArrowDownIcon size={15} />
              </RouteLink>
            </Button>
            <Button asChild variant="secondary" className="rx-hero-btn">
              <RouteLink to="/mascot">
                认识萝小白
                <ArrowUpRightIcon size={15} />
              </RouteLink>
            </Button>
          </div>
          <ul className="home-hero__categories" aria-label="项目分类">
            {homeCategories.map((category) => (
              <li key={category.id}>
                <span>{category.label}</span>
                <small>{category.note}</small>
              </li>
            ))}
          </ul>
        </div>

        <Card className="home-featured" padding="md">
          <Tabs value={activeId} onValueChange={(value) => setActiveId(value as ProjectRouteId)}>
            <div className="home-featured__bar">
              <TabsList
                size="sm"
                label="切换精选项目"
                items={featuredProjects.map((item) => ({
                  value: item.id,
                  label: projectById[item.id].shortName,
                }))}
              />
              <StatusBadge tone={statusTone(activeProject.status)}>{activeProject.status}</StatusBadge>
            </div>

            {featuredProjects.map((featured) => {
              const project = projectById[featured.id];
              return (
                <TabsContent key={featured.id} value={featured.id} className="home-featured__panel">
                  <div className="home-featured__scene">
                    <div className="home-featured__copy">
                      <Tag>{featured.category}</Tag>
                      <h2>{project.name}</h2>
                      <p className="home-featured__line">{featured.line}</p>
                      <p className="home-featured__tagline">{project.tagline}</p>
                      <div className="home-featured__cta">
                        <Button asChild size="sm" variant="secondary">
                          <RouteLink to={project.path} aria-label={`查看 ${project.name} 项目页`}>
                            {featured.cta}
                            <ArrowUpRightIcon size={14} />
                          </RouteLink>
                        </Button>
                      </div>
                    </div>
                    <div className="home-featured__visual">
                      <FeaturedArt projectId={project.id} />
                    </div>
                  </div>
                </TabsContent>
              );
            })}
          </Tabs>
        </Card>
      </div>
    </section>
  );
}
