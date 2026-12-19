import { useMemo, useState } from "react";
import { Card, StatusBadge, Tag, ToggleGroup } from "@radishintelligence/radish-ui-react";

import { getHomeCategory, homeCategories, homeCollection, type HomeCategoryId } from "../../data/homeShowcase";
import { projectById } from "../../data/projects";
import { ArrowUpRightIcon } from "../ui/Icons";
import { RouteLink } from "../ui/RouteLink";
import { statusTone } from "../ui/statusTone";

type FilterValue = "all" | HomeCategoryId;

export function HomeCollection() {
  const [activeCategory, setActiveCategory] = useState<FilterValue>("all");

  const filterItems = useMemo(
    () => [
      { value: "all", label: `全部 (${homeCollection.length})` },
      ...homeCategories.map((category) => ({
        value: category.id,
        label: category.note,
      })),
    ],
    [],
  );

  const visibleItems = useMemo(
    () =>
      activeCategory === "all"
        ? homeCollection
        : homeCollection.filter((item) => item.category === activeCategory),
    [activeCategory],
  );

  return (
    <section className="rx-section rx-section--surface home-collection" id="collection" aria-labelledby="home-collection-title">
      <span id="projects" className="home-collection__anchor" aria-hidden="true" />
      <div className="rx-container">
        <header className="rx-section-head">
          <div className="rx-section-head__copy">
            <p className="rx-eyebrow">The collection</p>
            <h2 id="home-collection-title" className="rx-section-title">
              全部项目
            </h2>
          </div>
          <ToggleGroup
            type="single"
            size="sm"
            label="按分类筛选项目"
            className="home-collection__filter"
            value={activeCategory}
            onValueChange={(value) => setActiveCategory(value as FilterValue)}
            items={filterItems}
          />
        </header>

        <div className="home-collection__grid">
          {visibleItems.map((item) => {
            const project = projectById[item.id];
            const category = getHomeCategory(item.category);

            return (
              <Card asChild key={project.id} padding="md" className="home-project-card rx-card-link">
                <RouteLink to={project.path} aria-label={`查看 ${project.name} 项目页`}>
                  <div className="home-project-card__top">
                    <span className="home-project-card__cat">{item.displayCategory ?? category.label}</span>
                    <StatusBadge tone={statusTone(project.status)}>{project.status}</StatusBadge>
                  </div>
                  <div className="home-project-card__title">
                    <h3>{project.name}</h3>
                    <ArrowUpRightIcon className="home-project-card__arrow" size={16} />
                  </div>
                  <p className="home-project-card__tagline">{project.tagline}</p>
                  <div className="home-project-card__foot">
                    {project.domain ? <Tag>{project.domain.name}</Tag> : <Tag>{project.orbitLabel}</Tag>}
                  </div>
                </RouteLink>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
