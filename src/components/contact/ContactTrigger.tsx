"use client";

import { useContactModal, type ContactContext } from "./ContactModalProvider";

type Props = ContactContext & {
  className?: string;
  children: React.ReactNode;
  /** Called after opening, e.g. to close a mobile menu */
  onOpened?: () => void;
};

/** A button that opens the shared contact modal. Safe to render from Server Components. */
export function ContactTrigger({ intent, service, source, className, children, onOpened }: Props) {
  const { open } = useContactModal();
  return (
    <button
      type="button"
      className={className}
      aria-haspopup="dialog"
      onClick={() => {
        open({ intent, service, source });
        onOpened?.();
      }}
    >
      {children}
    </button>
  );
}
