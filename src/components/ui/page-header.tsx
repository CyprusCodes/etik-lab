import { BreadcrumbNav } from "./breadcrumb-nav";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeaderProps {
  title: string;
  description?: string;
  breadcrumbs: BreadcrumbItem[];
  badge?: string;
  compact?: boolean;
}

export function PageHeader({
  title,
  description,
  breadcrumbs,
  badge,
  compact = false,
}: PageHeaderProps) {
  return (
    <section className={`bg-gradient-to-br from-primary to-primary-dark text-primary-foreground ${compact ? "pb-10 pt-28 sm:pb-12 sm:pt-32" : "pt-32 pb-16"}`}>
      <div className="container-wide">
        {/* <BreadcrumbNav items={breadcrumbs} /> */}
        {badge && (
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary-foreground/10 text-primary-foreground text-sm font-medium mb-4 border border-primary-foreground/20">
            {badge}
          </span>
        )}
        <h1 className={compact
          ? "max-w-5xl text-balance text-[1.75rem] font-bold leading-tight tracking-tight sm:text-4xl lg:text-[2.75rem]"
          : "heading-1 mb-4"}
        >{title}</h1>
        {description && (
          <p className={compact
            ? "mt-3 max-w-3xl text-pretty text-base leading-snug text-primary-foreground/90 sm:text-xl"
            : "body-large text-primary-foreground/80 max-w-3xl"}
          >
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
