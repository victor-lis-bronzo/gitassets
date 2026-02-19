import { DataTablePageHeaderProps } from '../_types';

export function DataTablePageHeader({ title, description, actionButton }: DataTablePageHeaderProps) {
  return (
    <div className="mb-8 flex items-center justify-between">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
        {description && <p className="text-muted-foreground">{description}</p>}
      </div>
      {actionButton}
    </div>
  );
}
