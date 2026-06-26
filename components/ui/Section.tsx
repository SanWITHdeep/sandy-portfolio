import { ReactNode } from "react";
import Container from "./Container";

export default function Section({
  id,
  children,
}: {
  id?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className="min-h-screen flex items-center py-24"
    >
      <Container>{children}</Container>
    </section>
  );
}