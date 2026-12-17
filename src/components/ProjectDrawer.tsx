import { Fragment, useEffect, useRef } from 'react';
import { ArrowRight, ExternalLink, X } from 'lucide-react';
import type { ProjectItem } from '../data';

interface ProjectDrawerProps {
  project: ProjectItem | null;
  onClose: () => void;
}

function isOutsideDialog(e: PointerEvent, dialog: HTMLDialogElement): boolean {
  const rect = dialog.getBoundingClientRect();
  return (
    e.clientX < rect.left ||
    e.clientX > rect.right ||
    e.clientY < rect.top ||
    e.clientY > rect.bottom
  );
}

export default function ProjectDrawer({ project, onClose }: ProjectDrawerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project && !dialog.open) {
      dialog.showModal();
    } else if (!project && dialog.open) {
      dialog.close();
    }
  }, [project]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    let pressedOutside = false;
    const handlePointerDown = (e: PointerEvent) => {
      pressedOutside = dialog.open && isOutsideDialog(e, dialog);
    };
    const handlePointerUp = (e: PointerEvent) => {
      if (dialog.open && pressedOutside && isOutsideDialog(e, dialog)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener('pointerdown', handlePointerDown);
    dialog.addEventListener('pointerup', handlePointerUp);
    return () => {
      dialog.removeEventListener('pointerdown', handlePointerDown);
      dialog.removeEventListener('pointerup', handlePointerUp);
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className="drawer-dialog"
      aria-labelledby="drawer-project-title"
      onClose={onClose}
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      {project && (
        <div className="drawer-panel">
          <div className="drawer-header">
            <div>
              <span className="project-category-badge">{project.category}</span>
              <h1
                id="drawer-project-title"
                style={{ fontSize: '1.35rem', fontWeight: 800, marginTop: '0.3rem', lineHeight: 1.25 }}
              >
                {project.title}
              </h1>
              <p style={{ color: 'var(--muted)', fontSize: '0.9rem', marginTop: '0.35rem' }}>
                {project.tagline}
              </p>
            </div>
            <button
              type="button"
              className="drawer-close"
              aria-label="Close case study"
              autoFocus
              onClick={() => dialogRef.current?.close()}
            >
              <X size={18} />
            </button>
          </div>

          <div>
            <h2 className="drawer-section-title">Problem & Context</h2>
            <p style={{ fontSize: '0.92rem', color: 'var(--text)', lineHeight: 1.65 }}>
              {project.problem}
            </p>
          </div>

          <div>
            <h2 className="drawer-section-title">Architecture Flow</h2>
            <div className="arch-flow">
              {project.architectureFlow.map((step, index) => (
                <Fragment key={step}>
                  <span className="arch-node">{step}</span>
                  {index < project.architectureFlow.length - 1 && (
                    <ArrowRight size={14} className="arch-arrow" aria-hidden="true" />
                  )}
                </Fragment>
              ))}
            </div>
          </div>

          <div>
            <h2 className="drawer-section-title">Key Engineering Highlights</h2>
            <ul className="timeline-points">
              {project.engineeringHighlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="drawer-section-title">Stack</h2>
            <div className="project-tags">
              {project.tags.map((tag) => (
                <span key={tag} className="tag">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {project.githubUrl && (
            <div>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline"
              >
                <ExternalLink size={16} />
                View Repository
              </a>
            </div>
          )}
        </div>
      )}
    </dialog>
  );
}
