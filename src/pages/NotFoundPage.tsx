import { Button, Empty } from "@radishintelligence/radish-ui-react";

import { projects } from "../data/projects";
import { CompassIcon } from "../components/ui/Icons";
import { RouteLink } from "../components/ui/RouteLink";

export function NotFoundPage() {
  return (
    <section className="not-found">
      <div className="rx-container">
        <Empty
          icon={<CompassIcon size={22} />}
          title="页面不存在"
          description={`RadishX 当前开放首页、${projects.length} 个产品介绍页、萝小白和 About。`}
          action={
            <Button asChild>
              <RouteLink to="/">回到首页</RouteLink>
            </Button>
          }
        />
      </div>
    </section>
  );
}
