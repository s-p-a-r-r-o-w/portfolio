import { FileText, Github, Linkedin, Mail } from 'lucide-react';
import { Button } from '@astryxdesign/core/Button';
import { Card } from '@astryxdesign/core/Card';
import { Divider } from '@astryxdesign/core/Divider';
import { Grid } from '@astryxdesign/core/Grid';
import { HStack } from '@astryxdesign/core/HStack';
import { Heading } from '@astryxdesign/core/Heading';
import { Link } from '@astryxdesign/core/Link';
import { Section } from '@astryxdesign/core/Section';
import { StatusDot } from '@astryxdesign/core/StatusDot';
import { Text } from '@astryxdesign/core/Text';
import { VStack } from '@astryxdesign/core/VStack';
import profileImage from '../assets/ghibli_dp.jpeg';
import { profile, proofStats } from '../data';

export default function HeroSection() {
  return (
    <Section
      id="top"
      variant="transparent"
      maxWidth={1120}
      paddingBlock={8}
      paddingInline={4}
      className="mx-auto scroll-mt-20"
    >
      <Grid columns={{ minWidth: 300, max: 2 }} gap={6} align="center">
        <VStack gap={4} hAlign="start">
          <HStack gap={1.5} vAlign="center" wrap="wrap">
            <StatusDot variant="success" label="Anthropic Certified" />
            <Link href="#certifications" color="secondary" size="sm" type="code">
              {profile.badgeText}
            </Link>
          </HStack>

          <VStack gap={1.5}>
            <Heading level={1} type="display-1" weight="medium">
              {profile.name}
            </Heading>
            <Text type="code" size="base" color="secondary">
              Backend &amp; Agentic AI Engineer · Bengaluru
            </Text>
          </VStack>

          <Text type="body" size="base" color="secondary">
            {profile.summary}
          </Text>

          <HStack gap={2} vAlign="center" wrap="wrap">
            <Button variant="primary" label="→ get in touch" href="#contact" />
            <Button variant="secondary" label="$ ls systems/" href="#projects" />
          </HStack>

          <HStack gap={3} vAlign="center" wrap="wrap">
            <Link href={profile.github} label="GitHub" isExternalLink size="sm" type="code" color="secondary">
              <HStack gap={1} vAlign="center">
                <Github size={14} />
                GitHub
              </HStack>
            </Link>
            <Link href={profile.linkedin} label="LinkedIn" isExternalLink size="sm" type="code" color="secondary">
              <HStack gap={1} vAlign="center">
                <Linkedin size={14} />
                LinkedIn
              </HStack>
            </Link>
            <Link href={`mailto:${profile.email}`} size="sm" type="code" color="secondary">
              <HStack gap={1} vAlign="center">
                <Mail size={14} />
                Email
              </HStack>
            </Link>
            <Link href={profile.resumeUrl} target="_blank" rel="noreferrer" size="sm" type="code" color="secondary">
              <HStack gap={1} vAlign="center">
                <FileText size={14} />
                Resume PDF
              </HStack>
            </Link>
          </HStack>

          <Divider />

          <HStack gap={5} wrap="wrap" vAlign="start">
            {proofStats.map((stat) => (
              <VStack key={stat.label} gap={0.5}>
                <Text type="code" size="xl" weight="semibold" color="accent" hasTabularNumbers>
                  {stat.value}
                </Text>
                <Text type="supporting" size="xsm" color="secondary">
                  {stat.label}
                </Text>
              </VStack>
            ))}
          </HStack>
        </VStack>

        <VStack hAlign="center">
          <Card padding={1} maxWidth={340} elevation="low">
            <VStack gap={0}>
              <img
                src={profileImage}
                alt={profile.name}
                className="w-full aspect-square object-cover block"
              />
              <Divider />
              <HStack padding={2} hAlign="between" vAlign="center" gap={2}>
                <Text type="code" size="xsm" color="secondary">
                  ~/saravanan.work
                </Text>
                <Text type="code" size="xsm" color="accent" hasTabularNumbers>
                  5 yrs · Agentic AI
                </Text>
              </HStack>
            </VStack>
          </Card>
        </VStack>
      </Grid>
    </Section>
  );
}
