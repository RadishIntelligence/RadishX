import { useEffect, useRef, useState } from "react";
import { Button, Card, StatusBadge, Tag, Toast } from "@radishintelligence/radish-ui-react";

import { ArrowUpRightIcon, CheckIcon, CopyIcon } from "../components/ui/Icons";
import { contacts, domainSurfaces, officialAccount, repositories } from "../data/contacts";
import { radishXRepositoryUrl } from "../data/navigation";
import { projects } from "../data/projects";
import { statusTone } from "../components/ui/statusTone";
import { RadishUIEntry } from "./RadishUIEntry";

function indexNumber(value: number) {
  return String(value).padStart(2, "0");
}

async function copyText(text: string) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand("copy");
  textarea.remove();
}

export function AboutPage() {
  const emailContact = contacts.find((contact) => contact.label === "Email");
  const webEntryCount = domainSurfaces.filter((surface) => surface.isIndependentEntry).length;
  const [copiedValue, setCopiedValue] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState("");
  const [toastOpen, setToastOpen] = useState(false);
  const [toastKey, setToastKey] = useState(0);
  const timerRef = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  async function handleCopyContact(label: string, value: string) {
    try {
      await copyText(value);
      setCopiedValue(value);
      setToastMessage(`已复制 ${label} 号：${value}`);
      setToastKey((current) => current + 1);
      setToastOpen(true);
      window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopiedValue(null), 1800);
    } catch {
      setToastMessage(`请手动复制 ${label} 号：${value}`);
      setToastKey((current) => current + 1);
      setToastOpen(true);
    }
  }

  return (
    <div className="about-page">
      <section className="about-hero">
        <div className="rx-container about-hero__grid">
          <div className="about-hero__copy">
            <p className="rx-eyebrow">About / RadishX</p>
            <h1 className="about-hero__title">关于 RadishX</h1>
            <p className="about-hero__statement">把好奇心，做成作品。</p>
            <p className="about-hero__intro">
              RadishX 是萝卜智能 · Radish Intelligence 的官网与统一入口。这个由个人发起和维护的项目系列，探索社区、创作、工程工具与基础技术；这里汇集项目、萝小白与公开联系方式。
            </p>
            <div className="about-hero__actions">
              <Button asChild className="rx-hero-btn">
                <a
                  href={radishXRepositoryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="打开 RadishX GitHub 仓库"
                >
                  访问 GitHub
                  <ArrowUpRightIcon size={15} />
                </a>
              </Button>
              {emailContact?.href ? (
                <Button asChild variant="secondary" className="rx-hero-btn">
                  <a href={emailContact.href}>
                    写信联系
                    <ArrowUpRightIcon size={15} />
                  </a>
                </Button>
              ) : null}
            </div>
          </div>

          <aside className="about-index" aria-label="RadishX 公开信息索引">
            <div className="about-index__head">
              <span>RadishX / Index</span>
              <span>2026</span>
            </div>
            <dl className="about-index__facts">
              <div>
                <dt>项目</dt>
                <dd>{indexNumber(projects.length)}</dd>
              </div>
              <div>
                <dt>仓库</dt>
                <dd>{indexNumber(repositories.length)}</dd>
              </div>
              <div>
                <dt>Web 入口</dt>
                <dd>{indexNumber(webEntryCount)}</dd>
              </div>
              <div>
                <dt>公众号</dt>
                <dd>01</dd>
              </div>
            </dl>
            <p className="about-index__foot">radishx.com / SOURCE AVAILABLE</p>
          </aside>
        </div>
      </section>

      <section className="rx-section rx-section--surface" id="contact">
        <div className="rx-container">
          <header className="rx-section-head">
            <div className="rx-section-head__copy">
              <p className="rx-eyebrow">Contact</p>
              <h2 className="rx-section-title">保持联系</h2>
            </div>
            <span className="rx-section-head__meta">合作 · 授权 · 交流</span>
          </header>

          <div className="about-contact__grid">
            <Card padding="md" className="about-qr">
              <div className="about-qr__frame">
                <img
                  src={officialAccount.asset}
                  width="512"
                  height="509"
                  alt={`${officialAccount.name}微信公众号二维码`}
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                />
              </div>
              <div className="about-qr__copy">
                <p className="rx-eyebrow">WeChat</p>
                <h3>{officialAccount.name}</h3>
                <p>扫码关注公众号，{officialAccount.summary}</p>
              </div>
            </Card>

            <div className="about-contact__list">
              {contacts.map((contact) => {
                if (contact.copyValue) {
                  const copied = copiedValue === contact.copyValue;
                  return (
                    <Card key={contact.label} padding="md" className="about-contact-card">
                      <div className="about-contact-card__body">
                        <span className="about-contact-card__label">
                          {contact.label} · {contact.intent}
                        </span>
                        <strong>{contact.value}</strong>
                        <p>{contact.note}</p>
                      </div>
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => handleCopyContact(contact.label, contact.copyValue!)}
                        aria-label={`${contact.action}：${contact.value}`}
                      >
                        {copied ? <CheckIcon size={14} /> : <CopyIcon size={14} />}
                        {copied ? "已复制" : contact.action}
                      </Button>
                    </Card>
                  );
                }

                const external = Boolean(contact.href?.startsWith("http"));
                return (
                  <Card asChild key={contact.label} padding="md" className="about-contact-card rx-card-link">
                    <a
                      href={contact.href}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noopener noreferrer" : undefined}
                      aria-label={`${contact.action}：${contact.value}`}
                    >
                      <div className="about-contact-card__body">
                        <span className="about-contact-card__label">
                          {contact.label} · {contact.intent}
                        </span>
                        <strong>{contact.value}</strong>
                        <p>{contact.note}</p>
                      </div>
                      <span className="about-contact-card__action">
                        {contact.action}
                        <ArrowUpRightIcon size={14} />
                      </span>
                    </a>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="rx-section" id="repositories">
        <div className="rx-container">
          <header className="rx-section-head">
            <div className="rx-section-head__copy">
              <p className="rx-eyebrow">Repositories</p>
              <h2 className="rx-section-title">源码与文档</h2>
            </div>
            <span className="rx-section-head__meta">{repositories.length} 个公开仓库 · GitHub</span>
          </header>
          <p className="rx-section-lead">
            官网、{projects.length} 个项目与 RadishUI 共享设计系统的源码和文档均托管于 GitHub；Radish、RadishInk 和 RadishUI 各有独立 Web 入口。
          </p>
          <div className="about-repo-grid">
            {repositories.map((repo) => (
              <Card asChild key={repo.name} padding="md" className="about-repo-card rx-card-link">
                <a
                  href={repo.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`打开 ${repo.name} GitHub 仓库：${repo.ownerRepo}`}
                >
                  <div className="about-repo-card__head">
                    <strong>{repo.name}</strong>
                    <StatusBadge tone={statusTone(repo.status)}>{repo.status}</StatusBadge>
                  </div>
                  <code className="about-repo-card__slug">{repo.ownerRepo}</code>
                  <p>{repo.description}</p>
                </a>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="rx-section rx-section--surface" id="domains">
        <div className="rx-container">
          <header className="rx-section-head">
            <div className="rx-section-head__copy">
              <p className="rx-eyebrow">Domains</p>
              <h2 className="rx-section-title">域名边界</h2>
            </div>
            <span className="rx-section-head__meta">{domainSurfaces.length} 个入口 · radishx.com</span>
          </header>
          <p className="rx-section-lead">
            {"radishx.com 是官网主域；www.radishx.com 保留兼容访问；Radish 与 RadishInk 各有独立 "}
            <span className="nowrap">Web 入口</span>
            {"；RadishUI 提供独立设计系统预览，其他项目只提供源码与文档入口。"}
          </p>
          <div className="about-domain-grid">
            {domainSurfaces.map((surface) => (
              <Card key={surface.domain} padding="md" className="about-domain-card">
                <div className="about-domain-card__head">
                  <Tag>{surface.label}</Tag>
                  <StatusBadge tone={statusTone(surface.status)}>{surface.status}</StatusBadge>
                </div>
                <strong>{surface.domain}</strong>
                <p>{surface.description}</p>
              </Card>
            ))}
          </div>

          <Card padding="md" className="about-radishui">
            <div className="about-radishui__copy">
              <strong>RadishUI</strong>
              <p>家族共享设计系统，提供语义 token、React 组件与展示范例。</p>
            </div>
            <RadishUIEntry />
          </Card>
        </div>
      </section>

      <Toast key={toastKey} open={toastOpen} onOpenChange={setToastOpen} message={toastMessage} />
    </div>
  );
}
