import { ArrowRight } from 'lucide-react';
import { capabilities, type ProjectCategory } from '../data';
import BorderGlow from './BorderGlow';
import SpotlightCard from './SpotlightCard';

interface CapabilitiesProps {
  onSelectCategory: (category: ProjectCategory) => void;
}

export default function Capabilities({ onSelectCategory }: CapabilitiesProps) {
  return (
    <section className="section" id="capabilities">
      <h3 className="section-label">What I Build</h3>
      <div className="capabilities-grid">
        {capabilities.map((cap) => (
          <BorderGlow key={cap.id} className="capability-card" borderRadius={0}>
            <SpotlightCard
              className="rounded-none h-full"
              borderColor="transparent"
              backgroundColor="transparent"
            >
              <div className="capability-inner">
                <span className="capability-subtitle">{cap.subtitle}</span>
                <h4 className="capability-title">{cap.title}</h4>
                <p className="capability-desc">{cap.description}</p>
                <ul className="capability-highlights">
                  {cap.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <button
                  type="button"
                  className="capability-link"
                  onClick={() => {
                    onSelectCategory(cap.targetFilter);
                    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  See systems <ArrowRight size={14} />
                </button>
              </div>
            </SpotlightCard>
          </BorderGlow>
        ))}
      </div>
    </section>
  );
}
