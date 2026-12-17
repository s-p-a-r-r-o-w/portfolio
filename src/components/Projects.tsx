import { ArrowRight } from 'lucide-react';
import { ClickableCard } from '@astryxdesign/core/ClickableCard';
import { Divider } from '@astryxdesign/core/Divider';
import { Grid } from '@astryxdesign/core/Grid';
import { HStack } from '@astryxdesign/core/HStack';
import { Heading } from '@astryxdesign/core/Heading';
import { Section } from '@astryxdesign/core/Section';
import { Tab, TabList } from '@astryxdesign/core/TabList';
import { Text } from '@astryxdesign/core/Text';
import { Token } from '@astryxdesign/core/Token';
import { VStack } from '@astryxdesign/core/VStack';
import { projects, type ProjectCategory, type ProjectItem } from '../data';
import ProjectDrawer from './ProjectDrawer';

const CATEGORIES: ProjectCategory[] = ['All', 'Agentic AI & MCP', 'Full-Stack Products'];

interface ProjectsProps {
  activeCategory: ProjectCategory;
  onCategoryChange: (category: ProjectCategory) => void;
  selectedProject: ProjectItem | null;
  onSelectProject: (project: ProjectItem | null) => void;
}

export default function Projects({
  activeCategory,
  onCategoryChange,
  selectedProject,
  onSelectProject,
}: ProjectsProps) {
  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <Section
      id="projects"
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
              02 · FEATURED WORK
            </Text>
            <Heading level={2} type="display-3" weight="medium">
              Selected Systems
            </Heading>
          </VStack>
          <Text type="code" size="sm" color="secondary" hasTabularNumbers>
            {`~/systems · ${filteredProjects.length} of ${projects.length} visible`}
          </Text>
        </HStack>

        <TabList
          value={activeCategory}
          onChange={(value) => onCategoryChange(value as ProjectCategory)}
          hasDivider
          edge="outsetStart"
        >
          {CATEGORIES.map((category) => (
            <Tab key={category} value={category} label={category} />
          ))}
        </TabList>

        <Grid columns={{ minWidth: 320, max: 2 }} gap={3} align="stretch">
          {filteredProjects.map((project, index) => (
            <ClickableCard
              key={project.id}
              label={`Inspect ${project.title} architecture`}
              padding={5}
              height="100%"
              onClick={() => onSelectProject(project)}
            >
              <VStack gap={2} height="100%" vAlign="between">
                <VStack gap={2}>
                  <HStack hAlign="between" vAlign="center" gap={2}>
                    <Text type="code" size="xsm" color="accent" weight="medium">
                      {`[0${index + 1}]`}
                    </Text>
                    <Text type="code" size="xsm" color="secondary">
                      {project.category}
                    </Text>
                  </HStack>

                  <Heading level={3} weight="semibold">
                    {project.title}
                  </Heading>

                  <Text type="body" size="sm" color="secondary">
                    {project.description}
                  </Text>

                  <HStack gap={1} wrap="wrap" paddingBlockStart={0.5}>
                    {project.tags.map((tag) => (
                      <Token key={tag} size="sm" label={tag} />
                    ))}
                  </HStack>
                </VStack>

                <HStack gap={1} vAlign="center" paddingBlockStart={1}>
                  <Text type="code" size="xsm" color="accent" weight="medium">
                    Inspect architecture
                  </Text>
                  <ArrowRight size={13} className="text-accent" />
                </HStack>
              </VStack>
            </ClickableCard>
          ))}
        </Grid>
      </VStack>

      <ProjectDrawer
        project={selectedProject}
        onClose={() => onSelectProject(null)}
      />
    </Section>
  );
}
