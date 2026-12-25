import { useLayoutEffect, useRef, type ReactNode } from "react";
import { Icon } from "./Icon";

export function ActivityDialog({
  title,
  onClose,
  children,
}: {
  title: string;
  onClose: () => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    dialog.querySelector("button")?.focus({ preventScroll: true });
    return () => dialog.close();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label={title}
      className="viewer"
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="viewer-body">
        <button className="viewer-close press" onClick={onClose} aria-label="Close preview">
          <Icon name="close" size={24} />
        </button>
        {children}
      </div>
    </dialog>
  );
}
