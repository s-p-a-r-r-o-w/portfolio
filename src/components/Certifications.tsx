import { ExternalLink } from 'lucide-react';
import { SiDocker } from 'react-icons/si';
import Anthropic from '@lobehub/icons/es/Anthropic';
import IBM from '@lobehub/icons/es/IBM';
import LangChain from '@lobehub/icons/es/LangChain';
import { Card } from '@astryxdesign/core/Card';
import { Divider } from '@astryxdesign/core/Divider';
import { HStack } from '@astryxdesign/core/HStack';
import { Heading } from '@astryxdesign/core/Heading';
import { List, ListItem } from '@astryxdesign/core/List';
import { Section } from '@astryxdesign/core/Section';
import { Text } from '@astryxdesign/core/Text';
import { VStack } from '@astryxdesign/core/VStack';
import elasticLogo from '../assets/elastic-logo.svg';
import { certifications, type IssuerKey } from '../data';

const getIssuerIcon = (issuerKey: IssuerKey) => {
  switch (issuerKey) {
    case 'anthropic':
      return <Anthropic size={24} className="shrink-0" aria-hidden="true" />;
    case 'langchain':
      return <LangChain size={24} className="shrink-0" aria-hidden="true" />;
    case 'ibm':
      return <IBM size={24} className="shrink-0" aria-hidden="true" />;
    case 'docker':
      return <SiDocker size={24} className="shrink-0" aria-hidden="true" />;
    case 'elastic':
      return <img src={elasticLogo} alt="" className="size-6 shrink-0" />;
  }
};

export default function Certifications() {
  return (
    <Section
      id="certifications"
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
              05 · CREDENTIALS
            </Text>
            <Heading level={2} type="display-3" weight="medium">
              Verified Certifications
            </Heading>
          </VStack>
          <Text type="code" size="sm" color="secondary" hasTabularNumbers>
            {`~/certs · ${certifications.length} verified`}
          </Text>
        </HStack>

        <Card padding={0}>
          <List hasDividers density="balanced">
            {certifications.map((cert) => (
              <ListItem
                key={cert.title}
                href={cert.credentialUrl}
                target="_blank"
                rel="noreferrer"
                startContent={getIssuerIcon(cert.issuerKey)}
                label={
                  <Text type="body" size="sm" weight="medium">
                    {cert.title}
                  </Text>
                }
                description={
                  <Text type="code" size="xsm" color="secondary">
                    {`${cert.issuer} · ${cert.date}`}
                  </Text>
                }
                endContent={<ExternalLink size={15} className="text-secondary shrink-0" aria-hidden="true" />}
              />
            ))}
          </List>
        </Card>
      </VStack>
    </Section>
  );
}
