import { FileText, Mail } from 'lucide-react';
import { Button } from '@astryxdesign/core/Button';
import { Card } from '@astryxdesign/core/Card';
import { Divider } from '@astryxdesign/core/Divider';
import { Grid } from '@astryxdesign/core/Grid';
import { HStack } from '@astryxdesign/core/HStack';
import { Heading } from '@astryxdesign/core/Heading';
import { Link } from '@astryxdesign/core/Link';
import { List, ListItem } from '@astryxdesign/core/List';
import { Section } from '@astryxdesign/core/Section';
import { StatusDot } from '@astryxdesign/core/StatusDot';
import { Text } from '@astryxdesign/core/Text';
import { VStack } from '@astryxdesign/core/VStack';
import { profile } from '../data';

const METADATA_ROWS = [
  { label: 'location', value: 'Bengaluru, India · IST' },
  { label: 'focus', value: 'Multi-Agent, MCP, RAG, FastAPI' },
  { label: 'certified', value: 'Claude Certified Architect – Pro' },
  { label: 'github', value: '@s-p-a-r-r-o-w', href: profile.github },
  { label: 'linkedin', value: 'in/saravanan-vallimanalan', href: profile.linkedin },
];

export default function ContactSection() {
  return (
    <Section
      id="contact"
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
              06 · GET IN TOUCH
            </Text>
            <Heading level={2} type="display-3" weight="medium">
              Let&apos;s build something.
            </Heading>
          </VStack>
          <HStack gap={1.5} vAlign="center">
            <StatusDot variant="success" label="Bengaluru IST" />
            <Text type="code" size="sm" color="secondary">
              ~/contact · Bengaluru · IST
            </Text>
          </HStack>
        </HStack>

        <Card padding={5}>
          <Grid columns={{ minWidth: 280, max: 2 }} gap={5} align="center">
            <VStack gap={3} hAlign="start">
              <Link
                href={`mailto:${profile.email}`}
                isStandalone
                size="lg"
                weight="semibold"
              >
                {`${profile.email} →`}
              </Link>
              <Text type="body" size="sm" color="secondary">
                Reach out for multi-agent architecture, MCP tooling, production RAG platforms, or full-stack backend engineering.
              </Text>
              <HStack gap={2} wrap="wrap">
                <Button
                  variant="primary"
                  label="→ email Saravanan"
                  href={`mailto:${profile.email}`}
                  icon={<Mail size={15} />}
                />
                <Button
                  variant="secondary"
                  label="Resume PDF"
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  icon={<FileText size={15} />}
                />
              </HStack>
            </VStack>

            <Card padding={0} variant="muted">
              <List density="compact" hasDividers>
                {METADATA_ROWS.map((row) => (
                  <ListItem
                    key={row.label}
                    href={row.href}
                    target={row.href ? '_blank' : undefined}
                    rel={row.href ? 'noreferrer' : undefined}
                    label={
                      <Text type="code" size="xsm" color="secondary">
                        {row.label}
                      </Text>
                    }
                    endContent={
                      <Text type="code" size="xsm" color={row.href ? 'accent' : 'primary'}>
                        {row.value}
                      </Text>
                    }
                  />
                ))}
              </List>
            </Card>
          </Grid>
        </Card>
      </VStack>
    </Section>
  );
}
