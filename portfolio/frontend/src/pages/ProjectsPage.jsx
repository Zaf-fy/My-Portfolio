import React, { useState } from 'react';
import { useFetch } from '../hooks/useFetch';
import { fetchProjects } from '../services/api';
import { ProjectCard } from '../components/projects/ProjectCard';
import { ProjectFilter } from '../components/projects/ProjectFilter';
import { PageLoader } from '../components/common/PageLoader';
import { ErrorState } from '../components/common/ErrorState';
import { EmptyState } from '../components/common/EmptyState';

export const ProjectsPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const { data: projects, loading, error, refetch } = useFetch(fetchProjects);

  const categories = [
    'All',
    'Full Stack',
    'Frontend',
    'Backend',
    'React',
    'Node.js',
    'MongoDB',
    'PostgreSQL'
  ];

  if (loading) return <PageLoader />;
  if (error) return <ErrorState message={error} onRetry={refetch} />;

  const filteredProjects = projects?.filter((proj) => {
    // Search query filter
    const matchesSearch =
      proj.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      proj.shortDescription.toLowerCase().includes(searchQuery.toLowerCase()) ||
      proj.technologies?.some((tech) => tech.name.toLowerCase().includes(searchQuery.toLowerCase()));

    if (!matchesSearch) return false;

    // Category / Technology filter
    if (selectedCategory === 'All') return true;
    if (['Full Stack', 'Frontend', 'Backend'].includes(selectedCategory)) {
      return proj.category === selectedCategory;
    }
    // Technology filter (React, Node.js, MongoDB, PostgreSQL)
    return proj.technologies?.some((tech) => tech.name.toLowerCase().includes(selectedCategory.toLowerCase()));
  }) || [];

  return (
    <div className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      
      {/* Page Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-bold uppercase tracking-widest text-accent-primary">
          Case Studies & Applications
        </span>
        <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-light-text dark:text-dark-text">
          Featured Projects & Works
        </h1>
        <p className="text-base sm:text-lg text-light-muted dark:text-dark-muted">
          Explore complete production systems, web applications, and backend REST APIs created with React, Node.js, Express, and MongoDB Atlas.
        </p>
      </div>

      {/* Filter & Search Toolbar */}
      <ProjectFilter
        categories={categories}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      {/* Projects Grid */}
      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <ProjectCard key={project._id || project.slug} project={project} />
          ))}
        </div>
      ) : (
        <EmptyState
          title="No projects match your filter"
          description="Try selecting a different category or clearing your search input."
        />
      )}

    </div>
  );
};
