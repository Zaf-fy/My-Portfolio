import React from 'react';

export const DataTable = ({
  columns,
  data,
  loading,
  emptyMessage = 'No records found.',
  pagination,
  onPageChange
}) => {
  if (loading) {
    return (
      <div className="w-full space-y-3 p-6 animate-pulse">
        <div className="h-10 bg-slate-200 dark:bg-slate-800 rounded-xl" />
        {[1, 2, 3, 4, 5].map((n) => (
          <div key={n} className="h-14 bg-slate-200 dark:bg-slate-800 rounded-xl" />
        ))}
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="p-12 text-center text-sm text-light-muted dark:text-dark-muted border border-dashed border-light-border dark:border-dark-border rounded-2xl">
        {emptyMessage}
      </div>
    );
  }

  return (
    <div className="w-full space-y-4">
      {/* Desktop Table View */}
      <div className="hidden md:block overflow-x-auto rounded-2xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="bg-light-bg/80 dark:bg-dark-bg/80 text-xs font-semibold uppercase tracking-wider text-light-muted dark:text-dark-muted border-b border-light-border dark:border-dark-border">
            <tr>
              {columns.map((col, idx) => (
                <th key={idx} className="px-6 py-4">
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-light-border/60 dark:divide-dark-border/60">
            {data.map((row, rIdx) => (
              <tr key={row._id || rIdx} className="hover:bg-light-bg/50 dark:hover:bg-dark-bg/50 transition-colors">
                {columns.map((col, cIdx) => (
                  <td key={cIdx} className="px-6 py-4 font-medium text-light-text dark:text-dark-text">
                    {col.accessor ? row[col.accessor] : col.cell ? col.cell(row) : null}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Card View */}
      <div className="md:hidden space-y-4">
        {data.map((row, rIdx) => (
          <div key={row._id || rIdx} className="p-5 rounded-2xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card shadow-sm space-y-3">
            {columns.map((col, cIdx) => (
              <div key={cIdx} className="flex items-center justify-between text-sm">
                <span className="text-xs font-bold uppercase text-light-muted dark:text-dark-muted">{col.header}:</span>
                <span className="text-right font-medium text-light-text dark:text-dark-text">
                  {col.accessor ? row[col.accessor] : col.cell ? col.cell(row) : null}
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* Pagination Controls */}
      {pagination && pagination.pages > 1 && (
        <div className="flex items-center justify-between pt-4 text-xs text-light-muted dark:text-dark-muted">
          <span>
            Page {pagination.page} of {pagination.pages} ({pagination.total} total items)
          </span>
          <div className="flex gap-2">
            <button
              disabled={pagination.page <= 1}
              onClick={() => onPageChange(pagination.page - 1)}
              className="px-3 py-1.5 rounded-lg border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card text-light-text dark:text-dark-text disabled:opacity-40"
            >
              Previous
            </button>
            <button
              disabled={pagination.page >= pagination.pages}
              onClick={() => onPageChange(pagination.page + 1)}
              className="px-3 py-1.5 rounded-lg border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card text-light-text dark:text-dark-text disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
