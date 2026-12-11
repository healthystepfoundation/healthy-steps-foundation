interface PageHeaderProps {
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Rendered above the title, e.g. a back link. */
  back?: React.ReactNode;
  /** Rendered beside the title on wide screens, below it on phones. */
  actions?: React.ReactNode;
}

/** The one header pattern every admin screen opens with. Presentational only. */
export default function PageHeader({
  title,
  description,
  back,
  actions,
}: PageHeaderProps): React.JSX.Element {
  return (
    <div className="mb-8 sm:mb-10">
      {back && <div className="mb-4">{back}</div>}
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <div className="mb-4 h-0.5 w-10 bg-amber-500" aria-hidden="true" />
          <h1 className="font-serif text-3xl font-bold text-warm-gray-900 sm:text-4xl">{title}</h1>
          {description && (
            <p className="mt-3 max-w-2xl text-base text-warm-gray-600">{description}</p>
          )}
        </div>
        {actions && <div className="shrink-0">{actions}</div>}
      </div>
    </div>
  );
}
