import { useLayoutEffect, useRef, useState } from "react";
import { Button, Dialog } from "@radish-ui/react";
import "@radish-ui/react/styles.css";
import { radishUISiteUrl } from "../data/navigation";

export default function RadishUIEntry({ onReady }: { onReady(button: HTMLButtonElement): void }) {
  const [radishUIDialogOpen, setRadishUIDialogOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  useLayoutEffect(() => {
    if (trigger.current) onReady(trigger.current);
  }, [onReady]);
  return (
    <>
      <Button ref={trigger} className="about2-radishui-entry__button" variant="secondary" onClick={() => setRadishUIDialogOpen(true)}>
        查看 RadishUI
      </Button>
      <Dialog
        className="about2-radishui-entry__dialog"
        open={radishUIDialogOpen}
        onOpenChange={setRadishUIDialogOpen}
        title="RadishUI"
        description="Radish 家族共享设计系统"
        footer={
          <Button variant="ghost" onClick={() => setRadishUIDialogOpen(false)}>
            关闭
          </Button>
        }
      >
        <p className="about2-radishui-entry__lead">
          RadishUI 的 React 与 tokens 包 26.12.1 已在 GitHub Packages 受限发行。
        </p>
        <p className="about2-radishui-entry__note">
          本页仍使用 26.11.1 试点包，仅接入 Button 与 Dialog。界面示例可在展示站预览。
        </p>
        <a
          className="about2-radishui-entry__link"
          href={radishUISiteUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          打开 ui.radishx.com
          <span aria-hidden="true">↗</span>
        </a>
      </Dialog>
    </>
  );
}
