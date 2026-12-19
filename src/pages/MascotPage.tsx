import { Button, Card, StatusBadge, Tag } from "@radishintelligence/radish-ui-react";

import { ArrowUpRightIcon } from "../components/ui/Icons";
import { RouteLink } from "../components/ui/RouteLink";
import {
  mascotExpressionItems,
  mascotForms,
  mascotGalleryItems,
  mascotGalleryNotes,
  mascotHeroCaption,
  mascotHeroImage,
  mascotName,
  mascotUsageGroups,
} from "../data/mascot";

function indexNumber(value: number) {
  return String(value).padStart(2, "0");
}

export function MascotPage() {
  return (
    <div className="mascot-page">
      <section className="mascot-hero">
        <div className="rx-container mascot-hero__grid">
          <div className="mascot-hero__copy">
            <p className="rx-eyebrow mascot-hero__eyebrow">Mascot / 萝小白</p>
            <h1 className="mascot-hero__title">{mascotName}</h1>
            <p className="mascot-hero__statement">三种形态，一个角色。</p>
            <p className="mascot-hero__intro">
              萝小白是 RadishX 的虚拟形象。原始形象、可爱Q版与虚拟形象完全体，分别承担标识、亲和表达与品牌主视觉。
            </p>
            <div className="mascot-hero__forms" aria-label="萝小白三种形态">
              {mascotForms.map((form) => (
                <span key={form.name} className="mascot-hero__pill">
                  {form.name}
                </span>
              ))}
            </div>
            <p className="mascot-hero__note">公开展示，不提供素材下载。</p>
          </div>

          <figure className="mascot-hero__stage">
            <div className="mascot-hero__ring" aria-hidden="true" />
            <img
              src={mascotHeroImage.src}
              width={mascotHeroImage.width}
              height={mascotHeroImage.height}
              alt={mascotHeroImage.alt}
              loading="eager"
              decoding="async"
              fetchPriority="high"
            />
            <figcaption>{mascotHeroCaption}</figcaption>
          </figure>
        </div>
      </section>

      <section className="rx-section rx-section--surface" id="forms">
        <div className="rx-container">
          <header className="rx-section-head">
            <div className="rx-section-head__copy">
              <p className="rx-eyebrow">Forms</p>
              <h2 className="rx-section-title">三种形态</h2>
            </div>
            <span className="rx-section-head__meta">Origin / Child / Mature</span>
          </header>
          <p className="rx-section-lead">从原始标识到长期主视觉，三种形态各自承担不同的表达任务。</p>
          <div className="mascot-form-grid">
            {mascotForms.map((form, index) => (
              <Card key={form.name} padding="none" className="mascot-form-card">
                <figure className="mascot-form-card__media">
                  <img
                    src={form.image.src}
                    width={form.image.width}
                    height={form.image.height}
                    alt={form.image.alt}
                    loading="lazy"
                    decoding="async"
                  />
                </figure>
                <div className="mascot-form-card__body">
                  <span className="mascot-form-card__index">
                    {indexNumber(index + 1)} / {form.code}
                  </span>
                  <h3>{form.name}</h3>
                  <p className="mascot-form-card__role">{form.role}</p>
                  <p className="mascot-form-card__desc">{form.description}</p>
                  <ul className="mascot-form-card__notes">
                    {form.notes.map((note) => (
                      <li key={note}>{note}</li>
                    ))}
                  </ul>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="rx-section" id="gallery">
        <div className="rx-container">
          <header className="rx-section-head">
            <div className="rx-section-head__copy">
              <p className="rx-eyebrow">Gallery</p>
              <h2 className="rx-section-title">表情与服装</h2>
            </div>
            <span className="rx-section-head__meta">{indexNumber(mascotGalleryItems.length)} 张展示</span>
          </header>
          <p className="rx-section-lead">服装变体、表情格与贴纸横图以整图展示；表情格与贴纸暂不拆分单张。</p>
          <div className="mascot-gallery-grid">
            {mascotGalleryItems.map((item) => (
              <Card key={item.title} padding="none" className="mascot-gallery-card">
                <figure className="mascot-gallery-card__media">
                  <img
                    src={item.image.src}
                    width={item.image.width}
                    height={item.image.height}
                    alt={item.image.alt}
                    loading="lazy"
                    decoding="async"
                  />
                </figure>
                <div className="mascot-gallery-card__body">
                  <div className="mascot-gallery-card__meta">
                    <Tag>{item.category}</Tag>
                    <StatusBadge tone="neutral">{item.publicStatus}</StatusBadge>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <p className="mascot-gallery-card__boundary">{item.boundary}</p>
                </div>
              </Card>
            ))}
            <Card tone="muted" padding="md" className="mascot-gallery-note">
              <p className="rx-eyebrow">Note</p>
              <strong>只展示，不提供下载。</strong>
              <p>所有图片仅用于 RadishX 站内展示，不表示可以自由复用。</p>
              <ul>
                {mascotGalleryNotes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </Card>
          </div>
        </div>
      </section>

      <section className="rx-section rx-section--surface" id="expressions">
        <div className="rx-container">
          <header className="rx-section-head">
            <div className="rx-section-head__copy">
              <p className="rx-eyebrow">Expressions</p>
              <h2 className="rx-section-title">十张表情</h2>
            </div>
            <span className="rx-section-head__meta">{indexNumber(mascotExpressionItems.length)} 张候选</span>
          </header>
          <p className="rx-section-lead">十张基础表情，作为站内展示候选；不提供下载、素材包或外部分发。</p>
          <div className="mascot-expression-grid">
            {mascotExpressionItems.map((item) => (
              <Card key={item.id} padding="sm" className="mascot-expression-card">
                <div className="mascot-expression-card__img">
                  <img
                    src={item.image.src}
                    width={item.image.width}
                    height={item.image.height}
                    alt={item.image.alt}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="mascot-expression-card__meta">
                  <span>{item.emotion}</span>
                  <StatusBadge tone="info">展示候选</StatusBadge>
                </div>
                <h3>{item.label}</h3>
                <p>{item.usage}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="rx-section" id="usage">
        <div className="rx-container">
          <header className="rx-section-head">
            <div className="rx-section-head__copy">
              <p className="rx-eyebrow">Usage</p>
              <h2 className="rx-section-title">使用边界</h2>
            </div>
            <Button asChild size="sm" variant="secondary">
              <RouteLink to="/about">
                合作与授权联系
                <ArrowUpRightIcon size={14} />
              </RouteLink>
            </Button>
          </header>
          <p className="rx-section-lead">萝小白是 RadishX 的长期品牌资产。以下四条边界适用于当前所有公开图片。</p>
          <div className="mascot-usage-grid">
            {mascotUsageGroups.map((group) => (
              <Card key={group.label} padding="md" className="mascot-usage-card">
                <Tag>{group.label}</Tag>
                <h3>{group.title}</h3>
                <p>{group.summary}</p>
                <ul>
                  {group.rules.map((rule) => (
                    <li key={rule}>{rule}</li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
