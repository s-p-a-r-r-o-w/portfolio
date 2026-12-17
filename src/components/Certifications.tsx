import { ExternalLink } from 'lucide-react';
import { SiDocker } from 'react-icons/si';
import Anthropic from '@lobehub/icons/es/Anthropic';
import elasticLogo from '../assets/elastic-logo.svg';
import ibmLogo from '../assets/ibm-svgrepo.svg';
import langchainLogo from '../assets/langchain-logo.png';
import { certifications, type IssuerKey } from '../data';
import BorderGlow from './BorderGlow';

const getIssuerIcon = (issuerKey: IssuerKey) => {
  switch (issuerKey) {
    case 'anthropic':
      return <Anthropic size={28} className="cert-icon" />;
    case 'langchain':
      return <img src={langchainLogo} alt="LangChain Academy" style={{ width: 28, height: 28, flexShrink: 0 }} />;
    case 'ibm':
      return <img src={ibmLogo} alt="IBM / Coursera" style={{ width: 28, height: 28, flexShrink: 0 }} />;
    case 'docker':
      return <SiDocker size={28} className="cert-icon" color="#2496ED" />;
    case 'elastic':
      return <img src={elasticLogo} alt="Elastic" style={{ width: 28, height: 28, flexShrink: 0 }} />;
  }
};

export default function Certifications() {
  return (
    <section className="section" id="certifications">
      <h3 className="section-label">Certifications</h3>
      <div className="certs-grid">
        {certifications.map((c) => (
          <BorderGlow key={c.title} className="cert-card" borderRadius={0}>
            {getIssuerIcon(c.issuerKey)}
            <div className="cert-body">
              <h4 className="cert-title">{c.title}</h4>
              <p className="cert-issuer">
                {c.issuer} · {c.date}
              </p>
            </div>
            <a
              href={c.credentialUrl}
              target="_blank"
              rel="noreferrer"
              className="cert-link"
              aria-label={`Verify ${c.title} credential`}
            >
              <ExternalLink size={16} />
            </a>
          </BorderGlow>
        ))}
      </div>
    </section>
  );
}
