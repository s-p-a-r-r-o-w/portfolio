import { Fragment } from 'react';
import { ArrowRight, ExternalLink, X } from 'lucide-react';
import { Button } from '@astryxdesign/core/Button';
import { Card } from '@astryxdesign/core/Card';
import { Divider } from '@astryxdesign/core/Divider';
import { Drawer } from '@astryxdesign/core/Drawer';
import { HStack } from '@astryxdesign/core/HStack';
import { Heading } from '@astryxdesign/core/Heading';
import { List, ListItem } from '@astryxdesign/core/List';
import { Text } from '@astryxdesign/core/Text';
import { Token } from '@astryxdesign/core/Token';
import { VStack } from '@astryxdesign/core/VStack';
import type { ProjectItem } from '../data';

interface ProjectDrawerProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export default function ProjectDrawer({ project, onClose }: ProjectDrawerProps) {
  return (
    <Drawer
      isOpen={Boolean(project)}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
      label={project?.title ?? 'System architecture'}
      side="end"
      width={560}
      padding={5}
    >
      {project && (
        <VStack gap={4}>
          <HStack hAlign="between" vAlign="start" gap={3}>
            <VStack gap={1}>
              <Text type="code" size="xsm" color="accent" weight="medium">
                {project.category}
              </Text>
              <Heading level={2} type="display-3" weight="semibold">
                {project.title}
              </Heading>
              <Text type="supporting" size="sm" color="secondary">
                {project.tagline}
              </Text>
            </VStack>
            <Button
              isIconOnly
              variant="ghost"
              size="sm"
              label="Close case study"
              icon={<X size={16} />}
              onClick={onClose}
            />
          </HStack>

          <Divider />

          <VStack gap={1.5}>
            <Text type="code" size="xsm" color="secondary" weight="semibold">
              PROBLEM &amp; CONTEXT
            </Text>
            <Text type="body" size="sm" color="primary">
              {project.problem}
            </Text>
          </VStack>

          <VStack gap={2}>
            <Text type="code" size="xsm" color="secondary" weight="semibold">
              ARCHITECTURE FLOW
            </Text>
            <HStack gap={1.5} wrap="wrap" vAlign="center">
              {project.architectureFlow.map((step, index) => (
                <Fragment key={step}>
                  <Card padding={2} variant="muted">
                    <Text type="code" size="xsm" weight="medium">
                      {step}
                    </Text>
                  </Card>
                  {index < project.architectureFlow.length - 1 && (
                    <ArrowRight size={14} className="text-accent shrink-0" aria-hidden="true" />
                  )}
                </Fragment>
              ))}
            </HStack>
          </VStack>

          <VStack gap={1.5}>
            <Text type="code" size="xsm" color="secondary" weight="semibold">
              KEY ENGINEERING HIGHLIGHTS
            </Text>
            <List density="compact" edge="flush">
              {project.engineeringHighlights.map((highlight) => (
                <ListItem
                  key={highlight}
                  startContent={
                    <Text type="code" size="xsm" color="accent">
                      ▸
                    </Text>
                  }
                  label={
                    <Text type="body" size="sm" color="primary">
                      {highlight}
                    </Text>
                  }
                />
              ))}
            </List>
          </VStack>

          <VStack gap={1.5}>
            <Text type="code" size="xsm" color="secondary" weight="semibold">
              STACK
            </Text>
            <HStack gap={1.5} wrap="wrap">
              {project.tags.map((tag) => (
                <Token key={tag} size="sm" label={tag} />
              ))}
            </HStack>
          </VStack>

          {project.githubUrl && (
            <HStack paddingBlockStart={1}>
              <Button
                variant="secondary"
                size="sm"
                label="View Repository"
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                icon={<ExternalLink size={14} />}
              />
            </HStack>
          )}
        </VStack>
      )}
    </Drawer>
  );
}
