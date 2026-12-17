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
  SiOllama,
} from 'react-icons/si';
import { FaAws, FaGoogle } from 'react-icons/fa';
import { VscTerminalBash } from 'react-icons/vsc';
import { HiOutlineLightBulb } from 'react-icons/hi';
import { MdOutlineSecurity, MdOutlinePolicy } from 'react-icons/md';
import { BsShieldLock, BsDatabaseLock } from 'react-icons/bs';
import { FiKey, FiShield, FiCheckCircle, FiCpu, FiDatabase, FiSearch } from 'react-icons/fi';
import Anthropic from '@lobehub/icons/es/Anthropic';
import HuggingFace from '@lobehub/icons/es/HuggingFace';
import LangChain from '@lobehub/icons/es/LangChain';
import LangGraph from '@lobehub/icons/es/LangGraph';
import LangSmith from '@lobehub/icons/es/LangSmith';
import Langfuse from '@lobehub/icons/es/Langfuse';
import MCP from '@lobehub/icons/es/MCP';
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
import fastmcpLogo from '../assets/fastmcp-logo.png';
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

function A2AIcon() {
  return (
    <svg
      width={15}
      height={15}
      viewBox="0 0 860 860"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <circle cx="544" cy="307" r="27" fill="currentColor" />
      <circle cx="154" cy="307" r="27" fill="currentColor" />
      <circle cx="706" cy="307" r="27" fill="currentColor" />
      <circle cx="316" cy="307" r="27" fill="currentColor" />
      <path
        d="M336.5 191.003H162C97.6588 191.003 45.5 243.162 45.5 307.503C45.5 371.844 97.6442 424.003 161.985 424.003C206.551 424.003 256.288 424.003 296.5 424.003C487.5 424.003 374 191.005 569 191.001C613.886 191 658.966 191 698.025 191C762.366 191.001 814.5 243.16 814.5 307.501C814.5 371.843 762.34 424.003 697.998 424.003H523.5"
        stroke="currentColor"
        strokeWidth="48"
        strokeLinecap="round"
      />
      <path
        d="M256 510.002C270.359 510.002 282 521.643 282 536.002C282 550.361 270.359 562.002 256 562.002H148C133.641 562.002 122 550.361 122 536.002C122 521.643 133.641 510.002 148 510.002H256ZM712 510.002C726.359 510.002 738 521.643 738 536.002C738 550.361 726.359 562.002 712 562.002H360C345.641 562.002 334 550.361 334 536.002C334 521.643 345.641 510.002 360 510.002H712Z"
        fill="currentColor"
      />
      <path
        d="M444 628.002C458.359 628.002 470 639.643 470 654.002C470 668.361 458.359 680.002 444 680.002H100C85.6406 680.002 74 668.361 74 654.002C74 639.643 85.6406 628.002 100 628.002H444ZM548 628.002C562.359 628.002 574 639.643 574 654.002C574 668.361 562.359 680.002 548 680.002C533.641 680.002 522 668.361 522 654.002C522 639.643 533.641 628.002 548 628.002ZM760 628.002C774.359 628.002 786 639.643 786 654.002C786 668.361 774.359 680.002 760 680.002H652C637.641 680.002 626 668.361 626 654.002C626 639.643 637.641 628.002 652 628.002H760Z"
        fill="currentColor"
      />
    </svg>
  );
}

const iconRegistry: Record<string, ReactNode> = {
  langgraph: <LangGraph size={16} aria-hidden="true" />,
  langchain: <LangChain size={16} aria-hidden="true" />,
  deepagents: <LangChain size={16} aria-hidden="true" />,
  anthropic: <Anthropic size={16} aria-hidden="true" />,
  mcp: <MCP size={16} aria-hidden="true" />,
  fastmcp: <img src={fastmcpLogo} alt="" className="size-4 shrink-0" />,
  a2a: <A2AIcon />,
  rag: <FiSearch size={14} className="text-accent" aria-hidden="true" />,
  huggingface: <HuggingFace.Color size={16} aria-hidden="true" />,
  ollama: <SiOllama size={15} aria-hidden="true" />,
  llamacpp: <img src={llamaCppLogo} alt="" className="size-4 shrink-0" />,
  mlxlm: <FiCpu size={14} aria-hidden="true" />,
  prompt: <HiOutlineLightBulb size={15} aria-hidden="true" />,
  langfuse: <Langfuse size={16} aria-hidden="true" />,
  langsmith: <LangSmith size={16} aria-hidden="true" />,
  eval: <FiCheckCircle size={14} className="text-accent" aria-hidden="true" />,
  elasticsearch: <img src={elasticLogo} alt="" className="size-4 shrink-0" />,
  opensearch: <img src={opensearchLogo} alt="" className="size-4 shrink-0" />,
  pgvector: <img src={postgresqlLogo} alt="" className="size-4 shrink-0" />,
  postgresql: <img src={postgresqlLogo} alt="" className="size-4 shrink-0" />,
  redis: <SiRedis size={15} aria-hidden="true" />,
  sqlalchemy: <SiSqlalchemy size={15} aria-hidden="true" />,
  alembic: <FiDatabase size={14} aria-hidden="true" />,
  python: <SiPython size={15} aria-hidden="true" />,
  fastapi: <SiFastapi size={15} aria-hidden="true" />,
  websockets: <SiSocketdotio size={15} aria-hidden="true" />,
  typescript: <SiTypescript size={15} aria-hidden="true" />,
  react: <SiReact size={15} aria-hidden="true" />,
  tailwind: <SiTailwindcss size={15} aria-hidden="true" />,
  capacitor: <SiCapacitor size={15} aria-hidden="true" />,
  bash: <VscTerminalBash size={15} aria-hidden="true" />,
  aws: <FaAws size={15} aria-hidden="true" />,
  azure: <img src={azureIcon} alt="" className="size-4 shrink-0" />,
  gcp: <FaGoogle size={14} aria-hidden="true" />,
  linux: <img src={linuxLogo} alt="" className="size-4 shrink-0" />,
  docker: <SiDocker size={15} aria-hidden="true" />,
  kubernetes: <SiKubernetes size={15} aria-hidden="true" />,
  jenkins: <img src={jenkinsLogo} alt="" className="size-4 shrink-0" />,
  githubactions: <SiGithubactions size={15} aria-hidden="true" />,
  sonarqube: <img src={sonarqubeLogo} alt="" className="size-4 shrink-0" />,
  kibana: <img src={kibanaSvg} alt="" className="size-4 shrink-0" />,
  logstash: <img src={logstashSvg} alt="" className="size-4 shrink-0" />,
  beats: <img src={beatsLogo} alt="" className="size-4 shrink-0" />,
  entra: <img src={azureIcon} alt="" className="size-4 shrink-0" />,
  oauth: <MdOutlineSecurity size={15} aria-hidden="true" />,
  jwt: <FiKey size={14} aria-hidden="true" />,
  rbac: <MdOutlinePolicy size={15} aria-hidden="true" />,
  iam: <FiShield size={14} aria-hidden="true" />,
  tls: <BsShieldLock size={14} aria-hidden="true" />,
  secrets: <BsDatabaseLock size={14} aria-hidden="true" />,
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
                          icon={iconRegistry[tech.iconKey] ?? <FiCpu size={14} aria-hidden="true" />}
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
