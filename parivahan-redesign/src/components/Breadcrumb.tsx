import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export const Breadcrumb: React.FC<BreadcrumbProps> = ({ items }) => {
  return (
    <nav aria-label="Breadcrumb" className="py-3 px-4 sm:px-0 text-xs text-muted">
      <ol className="flex items-center flex-wrap gap-1.5 list-none m-0 p-0">
        <li className="flex items-center gap-1.5">
          <Link
            to="/"
            className="text-muted hover:text-ashoka-blue flex items-center gap-1 focus-visible:ring-1 focus-visible:ring-focus rounded"
          >
            <Home className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Home</span>
          </Link>
        </li>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={index} className="flex items-center gap-1.5">
              <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
              {isLast || !item.to ? (
                <span
                  className="font-semibold text-ink max-w-[200px] sm:max-w-[300px] truncate"
                  aria-current="page"
                >
                  {item.label}
                </span>
              ) : (
                <Link
                  to={item.to}
                  className="text-muted hover:text-ashoka-blue focus-visible:ring-1 focus-visible:ring-focus rounded"
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};
