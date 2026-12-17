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
import { Card } from '@astryxdesign/core/Card';
import { Divider } from '@astryxdesign/core/Divider';
import { HStack } from '@astryxdesign/core/HStack';
import { Heading } from '@astryxdesign/core/Heading';
import { List, ListItem } from '@astryxdesign/core/List';
import { Section } from '@astryxdesign/core/Section';
import { Text } from '@astryxdesign/core/Text';
import { Token } from '@astryxdesign/core/Token';
import { VStack } from '@astryxdesign/core/VStack';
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
import { skillCategories } from '../data';

const iconRegistry: Record<string, ReactNode> = {
  langgraph: <LangGraph.Color size={16} />,
  langchain: <img src={langchainLogo} alt="" className="size-4 shrink-0" />,
  deepagents: <img src={langchainLogo} alt="" className="size-4 shrink-0" />,
  anthropic: <Anthropic size={16} />,
  mcp: <img src={mcpLogo} alt="" className="size-4 shrink-0" />,
  fastmcp: <img src={fastmcpLogo} alt="" className="size-4 shrink-0" />,
  a2a: <img src={a2aLogo} alt="" className="size-4 shrink-0" />,
  rag: <FiSearch size={14} className="text-accent" />,
  huggingface: <HuggingFace.Color size={16} />,
  ollama: <img src={ollamaLogo} alt="" className="size-4 shrink-0" />,
  llamacpp: <img src={llamaCppLogo} alt="" className="size-4 shrink-0" />,
  mlxlm: <FiCpu size={14} />,
  prompt: <HiOutlineLightBulb size={15} />,
  langfuse: <Langfuse.Color size={16} />,
  langsmith: <LangSmith.Color size={16} />,
  eval: <FiCheckCircle size={14} className="text-accent" />,
  elasticsearch: <img src={elasticLogo} alt="" className="size-4 shrink-0" />,
  opensearch: <img src={opensearchLogo} alt="" className="size-4 shrink-0" />,
  pgvector: <img src={postgresqlLogo} alt="" className="size-4 shrink-0" />,
  postgresql: <img src={postgresqlLogo} alt="" className="size-4 shrink-0" />,
  redis: <SiRedis size={15} />,
  sqlalchemy: <SiSqlalchemy size={15} />,
  alembic: <FiDatabase size={14} />,
  python: <SiPython size={15} />,
  fastapi: <SiFastapi size={15} />,
  websockets: <SiSocketdotio size={15} />,
  typescript: <SiTypescript size={15} />,
  react: <SiReact size={15} />,
  tailwind: <SiTailwindcss size={15} />,
  capacitor: <SiCapacitor size={15} />,
  bash: <VscTerminalBash size={15} />,
  aws: <FaAws size={15} />,
  azure: <img src={azureIcon} alt="" className="size-4 shrink-0" />,
  gcp: <FaGoogle size={14} />,
  linux: <img src={linuxLogo} alt="" className="size-4 shrink-0" />,
  docker: <SiDocker size={15} />,
  kubernetes: <SiKubernetes size={15} />,
  jenkins: <img src={jenkinsLogo} alt="" className="size-4 shrink-0" />,
  githubactions: <SiGithubactions size={15} />,
  sonarqube: <img src={sonarqubeLogo} alt="" className="size-4 shrink-0" />,
  kibana: <img src={kibanaSvg} alt="" className="size-4 shrink-0" />,
  logstash: <img src={logstashSvg} alt="" className="size-4 shrink-0" />,
  beats: <img src={beatsLogo} alt="" className="size-4 shrink-0" />,
  entra: <img src={azureIcon} alt="" className="size-4 shrink-0" />,
  oauth: <MdOutlineSecurity size={15} />,
  jwt: <FiKey size={14} />,
  rbac: <MdOutlinePolicy size={15} />,
  iam: <FiShield size={14} />,
  tls: <BsShieldLock size={14} />,
  secrets: <BsDatabaseLock size={14} />,
};

export default function Skills() {
  return (
    <Section
      id="skills"
      variant="transparent"
      maxWidth={1120}
      paddingBlock={6}
      paddingInline={4}
      className="mx-auto scroll-mt-20"
    >
      <VStack gap={4}>
        <Divider />
        <HStack hAlign="between" vAlign="end" wrap="wrap" gap={2}>
          <VStack gap={1}>
            <Text type="code" size="xsm" color="accent" weight="medium">
              04 · PRODUCTION STACK
            </Text>
            <Heading level={2} type="display-3" weight="medium">
              Skills
            </Heading>
          </VStack>
          <Text type="code" size="sm" color="secondary" hasTabularNumbers>
            {`~/stack · ${skillCategories.length} layers`}
          </Text>
        </HStack>

        <Card padding={0}>
          <List hasDividers density="spacious">
            {skillCategories.map((category) => (
              <ListItem
                key={category.label}
                align="start"
                label={
                  <VStack gap={2} paddingBlock={0.5}>
                    <Text type="code" size="xsm" color="secondary" weight="semibold">
                      {category.label}
                    </Text>
                    <HStack gap={1.5} wrap="wrap">
                      {category.skills.map((tech) => (
                        <Token
                          key={tech.title}
                          size="sm"
                          label={tech.title}
                          icon={iconRegistry[tech.iconKey] ?? <FiCpu size={14} />}
                          href={tech.href}
                        />
                      ))}
                    </HStack>
                  </VStack>
                }
              />
            ))}
          </List>
        </Card>
      </VStack>
    </Section>
  );
}
