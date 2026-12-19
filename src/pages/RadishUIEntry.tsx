import { useState } from "react";
import { Button, Dialog } from "@radishintelligence/radish-ui-react";

import { ArrowUpRightIcon } from "../components/ui/Icons";
import { radishUISiteUrl } from "../data/navigation";

export function RadishUIEntry() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button className="about-radishui__button" variant="secondary" onClick={() => setOpen(true)}>
        查看 RadishUI
      </Button>
      <Dialog
        className="about-radishui__dialog"
        open={open}
        onOpenChange={setOpen}
        title="RadishUI"
        description="Radish 家族共享设计系统"
        footer={
          <Button variant="ghost" onClick={() => setOpen(false)}>
            关闭
          </Button>
        }
      >
        <p className="about-radishui__lead">
          RadishUI 为家族产品提供统一的语义 token、React 组件与可复验的交互基准。
        </p>
        <p className="about-radishui__note">
          本站已采用 <code>@radishintelligence/radish-ui-*</code> 共享语义 token 与组件；完整目录与交互示例可在展示站预览。
        </p>
        <a
          className="about-radishui__link"
          href={radishUISiteUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          打开 ui.radishx.com
          <ArrowUpRightIcon size={15} />
        </a>
      </Dialog>
    </>
  );
}
