import type { ReactNode } from 'react';
import {
  SiReact,
  SiTypescript,
  SiPython,
  SiDocker,
  SiKubernetes,
  SiFastapi,
  SiRedis,
  SiTailwindcss,
  SiSqlalchemy,
  SiCapacitor,
  SiSocketdotio,
  SiGithubactions,
} from 'react-icons/si';
import { FaAws, FaGoogle } from 'react-icons/fa';
import { VscTerminalBash } from 'react-icons/vsc';
import { HiOutlineLightBulb } from 'react-icons/hi';
import { MdOutlineSecurity, MdOutlinePolicy } from 'react-icons/md';
import { BsShieldLock, BsDatabaseLock } from 'react-icons/bs';
import { FiKey, FiShield, FiCheckCircle, FiCpu, FiDatabase, FiSearch } from 'react-icons/fi';
import Anthropic from '@lobehub/icons/es/Anthropic';
import HuggingFace from '@lobehub/icons/es/HuggingFace';
import LangGraph from '@lobehub/icons/es/LangGraph';
import LangSmith from '@lobehub/icons/es/LangSmith';
import Langfuse from '@lobehub/icons/es/Langfuse';
import elasticLogo from '../assets/elasticsearch.svg';
import langchainLogo from '../assets/langchain-logo.png';
import mcpLogo from '../assets/mcp-logo.png';
import fastmcpLogo from '../assets/fastmcp-logo.png';
import a2aLogo from '../assets/a2a-logo.svg';
import ollamaLogo from '../assets/ollama.svg';
import llamaCppLogo from '../assets/llama-cpp-logo.svg';
import postgresqlLogo from '../assets/postgresql-logo.png';
import linuxLogo from '../assets/linux-logo.svg';
import jenkinsLogo from '../assets/jenkins-logo.svg';
import sonarqubeLogo from '../assets/sonarqube-logo.svg';
import opensearchLogo from '../assets/opensearch-logo.png';
import azureIcon from '../assets/azure-icon.svg';
import kibanaSvg from '../assets/kibana.svg';
import logstashSvg from '../assets/logstash.svg';
import beatsLogo from '../assets/elastic-beats.svg';
import { skillCategories, type SkillItem } from '../data';
import BorderGlow from './BorderGlow';
import SpotlightCard from './SpotlightCard';

const iconRegistry: Record<string, ReactNode> = {
  langgraph: <LangGraph.Color size={32} />,
  langchain: <img src={langchainLogo} alt="LangChain" style={{ width: 32, height: 32 }} />,
  deepagents: <img src={langchainLogo} alt="DeepAgents" style={{ width: 32, height: 32 }} />,
  anthropic: <Anthropic size={32} />,
  mcp: <img src={mcpLogo} alt="MCP" style={{ width: 32, height: 32 }} />,
  fastmcp: <img src={fastmcpLogo} alt="FastMCP" style={{ width: 32, height: 32 }} />,
  a2a: <img src={a2aLogo} alt="A2A Protocol" style={{ width: 32, height: 32 }} />,
  rag: <FiSearch color="#6C63FF" />,
  huggingface: <HuggingFace.Color size={32} />,
  ollama: <img src={ollamaLogo} alt="Ollama" style={{ width: 32, height: 32 }} />,
  llamacpp: <img src={llamaCppLogo} alt="llama.cpp" style={{ width: 32, height: 32 }} />,
  mlxlm: <FiCpu color="#0F172A" />,
  prompt: <HiOutlineLightBulb color="#F59E0B" />,
  langfuse: <Langfuse.Color size={32} />,
  langsmith: <LangSmith.Color size={32} />,
  eval: <FiCheckCircle color="#10B981" />,
  elasticsearch: <img src={elasticLogo} alt="Elasticsearch" style={{ width: 32, height: 32 }} />,
  opensearch: <img src={opensearchLogo} alt="OpenSearch" style={{ width: 32, height: 32 }} />,
  pgvector: <img src={postgresqlLogo} alt="pgVector" style={{ width: 32, height: 32 }} />,
  postgresql: <img src={postgresqlLogo} alt="PostgreSQL" style={{ width: 32, height: 32 }} />,
  redis: <SiRedis color="#DC382D" />,
  sqlalchemy: <SiSqlalchemy color="#D71F00" />,
  alembic: <FiDatabase color="#475569" />,
  python: <SiPython color="#3776AB" />,
  fastapi: <SiFastapi color="#009688" />,
  websockets: <SiSocketdotio color="#0F172A" />,
  typescript: <SiTypescript color="#3178C6" />,
  react: <SiReact color="#61DAFB" />,
  tailwind: <SiTailwindcss color="#06B6D4" />,
  capacitor: <SiCapacitor color="#119EFF" />,
  bash: <VscTerminalBash color="#4EAA25" />,
  aws: <FaAws color="#FF9900" />,
  azure: <img src={azureIcon} alt="Azure" style={{ width: 32, height: 32 }} />,
  gcp: <FaGoogle color="#4285F4" />,
  linux: <img src={linuxLogo} alt="Linux" style={{ width: 32, height: 32 }} />,
  docker: <SiDocker color="#2496ED" />,
  kubernetes: <SiKubernetes color="#326CE5" />,
  jenkins: <img src={jenkinsLogo} alt="Jenkins" style={{ width: 32, height: 32 }} />,
  githubactions: <SiGithubactions color="#2088FF" />,
  sonarqube: <img src={sonarqubeLogo} alt="SonarQube" style={{ width: 32, height: 32 }} />,
  kibana: <img src={kibanaSvg} alt="Kibana" style={{ width: 32, height: 32 }} />,
  logstash: <img src={logstashSvg} alt="Logstash" style={{ width: 32, height: 32 }} />,
  beats: <img src={beatsLogo} alt="Beats" style={{ width: 32, height: 32 }} />,
  entra: <img src={azureIcon} alt="Azure Entra ID" style={{ width: 32, height: 32 }} />,
  oauth: <MdOutlineSecurity color="#3B82F6" />,
  jwt: <FiKey color="#8B5CF6" />,
  rbac: <MdOutlinePolicy color="#6366F1" />,
  iam: <FiShield color="#10B981" />,
  tls: <BsShieldLock color="#EF4444" />,
  secrets: <BsDatabaseLock color="#EC4899" />,
};

const SkillCard = ({ tech }: { tech: SkillItem }) => {
  const icon = iconRegistry[tech.iconKey] ?? <FiCpu color="#6C63FF" />;
  const cardBody = (
    <div
      className="skill-card"
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '0.75rem 0.5rem',
        fontSize: '2rem',
        height: '100%',
      }}
    >
      {icon}
      <span
        style={{
          fontSize: '0.62rem',
          marginTop: '0.4rem',
          color: 'var(--text)',
          fontWeight: 600,
          textAlign: 'center',
          lineHeight: 1.2,
          wordBreak: 'break-word',
        }}
      >
        {tech.title}
      </span>
    </div>
  );

  return (
    <BorderGlow className="skill-card-wrapper" borderRadius={0}>
      <SpotlightCard
        className="rounded-none p-0 h-full"
        borderColor="transparent"
        backgroundColor="transparent"
      >
        {tech.href ? (
          <a
            href={tech.href}
            target="_blank"
            rel="noreferrer"
            title={tech.title}
            style={{ display: 'block', textDecoration: 'none', height: '100%', cursor: 'pointer' }}
          >
            {cardBody}
          </a>
        ) : (
          <div title={tech.title} style={{ height: '100%', cursor: 'default' }}>
            {cardBody}
          </div>
        )}
      </SpotlightCard>
    </BorderGlow>
  );
};

export default function Skills() {
  return (
    <section className="section" id="skills">
      <h3 className="section-label">Skills</h3>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
        {skillCategories.map((category) => (
          <div key={category.label}>
            <h4
              style={{
                fontSize: '0.75rem',
                fontWeight: 700,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: 'var(--muted)',
                marginBottom: '1rem',
              }}
            >
              {category.label}
            </h4>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(84px, 1fr))',
                gap: '1rem',
              }}
            >
              {category.skills.map((tech) => (
                <SkillCard key={tech.title} tech={tech} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
