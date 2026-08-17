import React, { useState } from 'react';
import { ExternalLink, Play, Eye, Sparkles, Filter, Globe, Palette, Video, Layers, CheckCircle2 } from 'lucide-react';
import { PORTFOLIO_PROJECTS } from '../data/portfolioData';
import { PortfolioProject, ProjectCategory } from '../types';

interface PortfolioShowcaseProps {
  onSelectProject: (project: PortfolioProject) => void;
  onRequestSimilar: (projectTitle: string) => void;
}

export const PortfolioShowcase: React.FC<PortfolioShowcaseProps> = ({
  onSelectProject,
  onRequestSimilar,
}) => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');

  const filteredProjects = activeCategory === 'all'
    ? PORTFOLIO_PROJECTS
    : PORTFOLIO_PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section id="portfolio" className="py-16 md:py-24 bg-stone-50/60 border-b border-stone-200/70">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800 mb-3">
              <span>Client Work & Proof of Skill</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-stone-900">
              Sample Portfolio Projects
            </h2>
            <p className="mt-2 text-stone-600 max-w-2xl text-sm sm:text-base">
              Explore real-world client deliverables featuring live business websites, promotional flyers, viral short-form video edits, and complete brand systems.
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-white border border-stone-200 shadow-2xs">
            <button
              onClick={() => setActiveCategory('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeCategory === 'all'
                  ? 'bg-amber-600 text-white shadow-xs'
                  : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100'
              }`}
            >
              All Projects ({PORTFOLIO_PROJECTS.length})
            </button>
            <button
              onClick={() => setActiveCategory('website')}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeCategory === 'website'
                  ? 'bg-amber-600 text-white shadow-xs'
                  : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100'
              }`}
            >
              <Globe className="h-3 w-3" />
              <span>Websites</span>
            </button>
            <button
              onClick={() => setActiveCategory('flyer')}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeCategory === 'flyer'
                  ? 'bg-amber-600 text-white shadow-xs'
                  : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100'
              }`}
            >
              <Palette className="h-3 w-3" />
              <span>Flyers & Posters</span>
            </button>
            <button
              onClick={() => setActiveCategory('video')}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeCategory === 'video'
                  ? 'bg-amber-600 text-white shadow-xs'
                  : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100'
              }`}
            >
              <Video className="h-3 w-3" />
              <span>Videos & Reels</span>
            </button>
            <button
              onClick={() => setActiveCategory('branding')}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeCategory === 'branding'
                  ? 'bg-amber-600 text-white shadow-xs'
                  : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100'
              }`}
            >
              <Layers className="h-3 w-3" />
              <span>Brand Kits</span>
            </button>
          </div>
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredProjects.map((project) => {
            const isVideo = project.category === 'video';
            const isWeb = project.category === 'website';
            const isFlyer = project.category === 'flyer';

            return (
              <div
                key={project.id}
                id={`project-${project.id}`}
                className="group relative flex flex-col rounded-2xl border border-stone-200 bg-white overflow-hidden shadow-xs hover:shadow-xl hover:border-amber-300 transition-all duration-300"
              >
                {/* Media Preview Container */}
                <div className="relative aspect-16/10 w-full overflow-hidden bg-stone-900">
                  <img
                    src={project.image}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 opacity-90 group-hover:opacity-100"
                  />

                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-linear-to-t from-stone-950/80 via-transparent to-black/20" />

                  {/* Top Badge: Category & Location */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                    <span className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-bold text-white uppercase tracking-wider backdrop-blur-md shadow-xs ${
                      isWeb ? 'bg-amber-600/90' : isFlyer ? 'bg-emerald-600/90' : isVideo ? 'bg-indigo-600/90' : 'bg-stone-800/90'
                    }`}>
                      {isWeb && <Globe className="h-3 w-3" />}
                      {isFlyer && <Palette className="h-3 w-3" />}
                      {isVideo && <Video className="h-3 w-3" />}
                      <span>{project.category}</span>
                    </span>

                    <span className="text-[10px] bg-stone-900/80 text-stone-300 backdrop-blur-md px-2 py-0.5 rounded font-medium">
                      {project.location}
                    </span>
                  </div>

                  {/* Play icon overlay for videos */}
                  {isVideo && (
                    <div 
                      onClick={() => onSelectProject(project)}
                      className="absolute inset-0 flex items-center justify-center cursor-pointer group-hover:scale-110 transition-transform"
                    >
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/90 text-stone-900 shadow-lg backdrop-blur-sm">
                        <Play className="h-5 w-5 fill-stone-900 ml-0.5" />
                      </div>
                    </div>
                  )}

                  {/* Live URL / View Trigger */}
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white">
                    <span className="text-xs font-semibold text-stone-200 drop-shadow-sm truncate max-w-[70%]">
                      {project.client}
                    </span>
                    <button
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-amber-300 hover:text-white transition-colors"
                    >
                      <span>Case Study</span>
                      <Eye className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                {/* Content Details */}
                <div className="p-5 flex flex-col grow">
                  <h3 
                    onClick={() => onSelectProject(project)}
                    className="font-bold text-base text-stone-900 mb-1.5 group-hover:text-amber-700 transition-colors cursor-pointer"
                  >
                    {project.title}
                  </h3>
                  
                  <p className="text-xs text-stone-600 line-clamp-2 leading-relaxed mb-4">
                    {project.description}
                  </p>

                  {/* Highlight Metric */}
                  {project.metrics && project.metrics.length > 0 && (
                    <div className="grid grid-cols-2 gap-2 mb-4 p-2.5 rounded-xl bg-stone-50 border border-stone-100 text-xs">
                      {project.metrics.slice(0, 2).map((m, idx) => (
                        <div key={idx}>
                          <span className="text-[10px] text-stone-500 block truncate">{m.label}</span>
                          <span className="font-extrabold text-stone-900 text-xs">{m.value}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-5 mt-auto">
                    {project.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="rounded-md bg-stone-100 px-2 py-0.5 text-[10px] font-medium text-stone-600"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Card Bottom CTA */}
                  <div className="flex items-center gap-2 pt-3 border-t border-stone-100">
                    <button
                      onClick={() => onSelectProject(project)}
                      className="grow flex items-center justify-center gap-1.5 rounded-lg border border-stone-200 bg-white py-2 text-xs font-semibold text-stone-700 hover:bg-stone-50 hover:text-stone-900 transition-colors"
                    >
                      <Eye className="h-3.5 w-3.5 text-stone-500" />
                      <span>View Details</span>
                    </button>

                    <button
                      onClick={() => onRequestSimilar(project.title)}
                      className="grow flex items-center justify-center gap-1.5 rounded-lg bg-stone-900 py-2 text-xs font-semibold text-white hover:bg-stone-800 transition-colors"
                    >
                      <span>I Want This</span>
                    </button>
                  </div>

                </div>

              </div>
            );
          })}
        </div>

        {/* Live Site Link Reference Banner */}
        <div className="mt-12 text-center p-6 rounded-2xl bg-white border border-stone-200 shadow-2xs flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-left">
            <h4 className="text-sm font-bold text-stone-900 flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-amber-600" />
              <span>Official Live Portfolio Deployment</span>
            </h4>
            <p className="text-xs text-stone-500 mt-0.5">
              You can also view the live Vercel hosted link: <span className="font-mono text-stone-800">https://waheedportfoliosite.vercel.app/</span>
            </p>
          </div>
          <a
            href="https://waheedportfoliosite.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-semibold transition-colors shrink-0"
          >
            <span>Visit Live Vercel Site</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

      </div>
    </section>
  );
};
