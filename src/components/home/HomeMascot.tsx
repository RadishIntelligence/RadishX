import { Button } from "@radishintelligence/radish-ui-react";

import { ArrowUpRightIcon } from "../ui/Icons";
import { RouteLink } from "../ui/RouteLink";

export function HomeMascot() {
  return (
    <section className="rx-section home-mascot" aria-labelledby="home-mascot-title">
      <div className="rx-container">
        <div className="home-mascot__banner">
          <div className="home-mascot__copy">
            <p className="rx-eyebrow home-mascot__eyebrow">Mascot / 01</p>
            <h2 id="home-mascot-title">萝小白</h2>
            <p className="home-mascot__intro">
              RadishX 的虚拟形象。她不是某个产品功能，而是这一系列项目共同的性格与入口。
            </p>
            <div className="home-mascot__actions">
              <Button asChild variant="secondary" className="home-mascot__btn">
                <RouteLink to="/mascot">
                  认识她
                  <ArrowUpRightIcon size={15} />
                </RouteLink>
              </Button>
            </div>
          </div>
          <div className="home-mascot__stage">
            <div className="home-mascot__ring" aria-hidden="true" />
            <img
              src="/images/mascot/radish-mature-standing-grayjade-v1-transparent.png"
              width="941"
              height="1672"
              alt="萝小白灰玉主题完全体站姿立绘"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
