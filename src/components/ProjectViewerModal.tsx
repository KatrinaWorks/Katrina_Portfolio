import { useEffect } from 'react';
import { ExternalLink, X } from 'lucide-react';
import {
  categoryToPreview,
  categoryTools,
  type ProjectItem,
} from '../data/portfolioData';

interface ProjectViewerModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectViewerModal({ project, onClose }: ProjectViewerModalProps) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const embedUrl = project.sheetId
    ? `https://docs.google.com/spreadsheets/d/${project.sheetId}/preview?rm=minimal`
    : '';
  const tools = [
    project.label,
    ...(categoryTools[project.category] || ['Spreadsheet system', 'Operational support']),
  ];
  const headers = categoryToPreview[project.category] || [
    'Workspace Item',
    'System Area',
    'Review Status',
    'Notes',
  ];

  const summaryRows = [
    [project.title, project.label, 'Preview Ready', 'Viewable inside portfolio'],
    [project.client, 'Client / Context', 'Organized', 'Verified operational layout'],
    ['Spreadsheet Structure', 'Rows & Columns', 'Active', 'Live Google Sheets embed above'],
    ['Project Viewer', 'Portfolio Modal', 'Complete', 'Full workbook accessible'],
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#051A24]/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="viewerModalTitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-6xl max-h-[92vh] bg-white rounded-[28px] shadow-[0_30px_90px_rgba(5,26,36,0.28)] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="px-6 py-5 bg-[#F9FBFC] border-b border-[#051A24]/10 flex items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="font-mono-label text-[11px] uppercase tracking-wider text-[#273C46]">
              #{project.id} · {project.label} System
            </div>
            <h3
              id="viewerModalTitle"
              className="font-serif-accent text-2xl md:text-[28px] text-[#051A24] leading-tight mt-1"
            >
              {project.title}
            </h3>
            <div className="mt-1.5 text-xs md:text-sm text-[#273C46]">
              {project.client} · {tools.join(' · ')}
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {project.sourceUrl && (
              <a
                href={project.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-medium text-[#051A24] shadow-[0_0_0_1px_rgba(5,26,36,0.12)] hover:bg-slate-50 transition-colors"
              >
                <span className="hidden sm:inline">Open in Sheets</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project viewer"
              className="w-10 h-10 rounded-full bg-white border border-[#051A24]/15 flex items-center justify-center text-[#051A24] hover:bg-[#051A24] hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="overflow-y-auto p-4 sm:p-6 bg-[#F4F7F9] space-y-5">
          {embedUrl && (
            <div className="rounded-2xl overflow-hidden bg-white border border-[#051A24]/10 shadow-sm">
              <iframe
                src={embedUrl}
                title={`Spreadsheet preview for ${project.title}`}
                loading="lazy"
                className="w-full h-[56vh] min-h-[420px] border-0 bg-white"
              />
            </div>
          )}

          {/* Structured Summary Fallback */}
          <div className="rounded-2xl bg-white border border-[#051A24]/10 overflow-hidden">
            <div className="px-4 py-2.5 bg-[#F9FBFC] border-b border-[#051A24]/10 font-mono-label text-[11px] uppercase tracking-wider text-[#273C46]">
              Structured Project Summary
            </div>
            <div className="overflow-x-auto">
              <div className="min-w-[620px]">
                <div className="grid grid-cols-[44px_1.3fr_1fr_1fr_1fr] bg-[#F4F7F9] border-b border-[#051A24]/10 font-mono-label text-[10px] uppercase tracking-wider text-[#273C46]">
                  <div className="px-3 py-2.5 text-center border-r border-[#051A24]/10">#</div>
                  <div className="px-3 py-2.5 border-r border-[#051A24]/10">{headers[0]}</div>
                  <div className="px-3 py-2.5 border-r border-[#051A24]/10">{headers[1]}</div>
                  <div className="px-3 py-2.5 border-r border-[#051A24]/10">{headers[2]}</div>
                  <div className="px-3 py-2.5">{headers[3]}</div>
                </div>
                <div className="divide-y divide-[#051A24]/10">
                  {summaryRows.map((row, idx) => (
                    <div
                      key={idx}
                      className="grid grid-cols-[44px_1.3fr_1fr_1fr_1fr] text-xs text-[#0D212C]"
                    >
                      <div className="px-3 py-3 text-center font-mono-label text-[#273C46] bg-[#F9FBFC] border-r border-[#051A24]/10 tabular-nums">
                        {idx + 1}
                      </div>
                      <div className="px-3 py-3 font-medium border-r border-[#051A24]/10">{row[0]}</div>
                      <div className="px-3 py-3 text-[#273C46] border-r border-[#051A24]/10">{row[1]}</div>
                      <div className="px-3 py-3 font-medium text-[#051A24] border-r border-[#051A24]/10">{row[2]}</div>
                      <div className="px-3 py-3 text-[#273C46]">{row[3]}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
