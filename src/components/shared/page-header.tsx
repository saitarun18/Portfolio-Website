import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/utils";

/** Consistent page top that clears the fixed navbar. */
export function PageHeader({
  eyebrow,
  title,
  description,
  className,
  children,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <Container className={cn("pt-32 pb-10 sm:pt-36", className)}>
      <SectionHeading
        eyebrow={eyebrow}
        title={title}
        description={description}
        align="left"
      />
      {children && <div className="mt-8">{children}</div>}
    </Container>
  );
}
