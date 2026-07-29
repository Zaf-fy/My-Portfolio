import React from 'react';
import { HiSearch } from 'react-icons/hi';

export const ProjectFilter = ({
  categories,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange
}) => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
      {/* Search Input */}
      <div className="relative w-full md:w-80">
        <HiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-light-muted dark:text-dark-muted" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search projects or technologies..."
          className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card text-light-text dark:text-dark-text text-sm focus:outline-none focus:border-accent-primary transition-colors"
        />
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => onSelectCategory(cat)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              selectedCategory === cat
                ? 'bg-accent-primary text-white shadow-md shadow-accent-primary/20'
                : 'border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card text-light-muted dark:text-dark-muted hover:text-light-text dark:hover:text-dark-text hover:border-accent-primary/40'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>
    </div>
  );
};
