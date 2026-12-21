import type { ReactNode } from "react";

type BadgeProps = {
  children: ReactNode;
};

export default function Badge({ children }: BadgeProps) {
  return (
    <span className="mb-2 block text-xs font-semibold uppercase tracking-wider text-blue-600">
      {children}
    </span>
  );
}
