import React, { useState } from 'react';
import { X, ExternalLink, Play, Pause, Volume2, VolumeX, CheckCircle, ArrowRight, MessageCircle, MapPin, Tag, Wrench, ShieldCheck } from 'lucide-react';
import { PortfolioProject, UserProfile } from '../types';

interface ProjectModalProps {
  project: PortfolioProject | null;
  profile: UserProfile;
  onClose: () => void;
  onRequestSimilar: (projectTitle: string) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  profile,
  onClose,
  onRequestSimilar,
}) => {
  if (!project) return null;

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  const isVideo = project.category === 'video';
  const isWeb = project.category === 'website';
  const isFlyer = project.category === 'flyer';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 bg-stone-950/75 backdrop-blur-sm overflow-y-auto animate-in fade-in duration-200">
      
      {/* Modal Container */}
      <div 
        className="relative w-full max-w-4xl rounded-2xl bg-white shadow-2xl overflow-hidden border border-stone-200 max-h-[90vh] flex flex-col my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-stone-200 bg-stone-50/90 sticky top-0 z-10">
          <div className="flex items-center gap-2.5">
            <span className="rounded-md bg-amber-100 text-amber-800 px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider">
              {project.category}
            </span>
            <span className="text-xs text-stone-500 font-medium flex items-center gap-1">
              <MapPin className="h-3 w-3 text-stone-400" />
              {project.location}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-stone-400 hover:text-stone-700 hover:bg-stone-200/60 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Modal Body */}
        <div className="overflow-y-auto p-6 sm:p-8 space-y-8">
          
          {/* Media Player / Image Canvas */}
          <div className="relative rounded-2xl overflow-hidden bg-stone-900 shadow-md">
            {isVideo && project.videoUrl ? (
              <div className="relative aspect-16/9 w-full flex items-center justify-center bg-black">
                <video
                  src={project.videoUrl}
                  poster={project.image}
                  className="h-full w-full object-contain"
                  controls
                  playsInline
                  autoPlay
                />
              </div>
            ) : (
              <div className="relative aspect-16/9 w-full overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
            )}
          </div>

          {/* Title & Overview */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-2">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight">
                {project.title}
              </h2>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-stone-50 px-3.5 py-1.5 text-xs font-bold text-stone-800 hover:bg-stone-100 transition-colors shrink-0"
                >
                  <span>Open Live Site</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
            
            <p className="text-sm font-semibold text-amber-800 mb-4">
              Client: {project.client} ({project.location})
            </p>

            <p className="text-sm sm:text-base text-stone-700 leading-relaxed">
              {project.fullCaseStudy || project.description}
            </p>
          </div>

          {/* Metrics & Impact */}
          {project.metrics && project.metrics.length > 0 && (
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-3">Key Results & Metrics</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {project.metrics.map((metric, idx) => (
                  <div key={idx} className="rounded-xl border border-stone-200 bg-stone-50 p-3.5">
                    <span className="text-[11px] text-stone-500 block">{metric.label}</span>
                    <span className="text-lg font-extrabold text-stone-900">{metric.value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Deliverables List */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-3">Project Deliverables</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {project.deliverables.map((item, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs sm:text-sm text-stone-700 rounded-lg bg-stone-50 p-2.5 border border-stone-100">
                  <CheckCircle className="h-4 w-4 text-emerald-600 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Tools Used */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-2 flex items-center gap-1.5">
              <Wrench className="h-3.5 w-3.5 text-stone-400" />
              <span>Tools & Technologies</span>
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.toolsUsed.map((tool, idx) => (
                <span key={idx} className="rounded-md border border-stone-200 bg-white px-2.5 py-1 text-xs font-semibold text-stone-700">
                  {tool}
                </span>
              ))}
            </div>
          </div>

          {/* Bottom Action Card */}
          <div className="rounded-2xl bg-stone-900 text-white p-6 flex flex-col sm:flex-row items-center justify-between gap-5">
            <div>
              <h4 className="font-bold text-base text-white">Need a similar project for your business?</h4>
              <p className="text-xs text-stone-400 mt-0.5">
                Fast turnaround, high quality, and transparent pricing in Ghanaian Cedis (GH₵).
              </p>
            </div>
            
            <div className="flex items-center gap-2.5 w-full sm:w-auto">
              <button
                onClick={() => {
                  onRequestSimilar(project.title);
                  onClose();
                }}
                className="grow sm:grow-0 inline-flex items-center justify-center gap-2 rounded-xl bg-amber-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-amber-700 transition-colors shadow-sm"
              >
                <span>Request Similar Project</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <a
                href={`https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(`Hi ${profile.name}, I loved your project "${project.title}" and would like to build something similar for my business.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center p-2.5 rounded-xl bg-emerald-600 text-white hover:bg-emerald-700 transition-colors"
                title="Chat on WhatsApp"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
