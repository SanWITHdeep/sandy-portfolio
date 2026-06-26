import { ReactNode } from "react";

export default function Container({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="mx-auto w-[92%] max-w-7xl">
      {children}
    </div>
  );
}