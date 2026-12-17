import { ArrowRight } from 'lucide-react';
import { ClickableCard } from '@astryxdesign/core/ClickableCard';
import { Divider } from '@astryxdesign/core/Divider';
import { Grid } from '@astryxdesign/core/Grid';
import { HStack } from '@astryxdesign/core/HStack';
import { Heading } from '@astryxdesign/core/Heading';
import { Section } from '@astryxdesign/core/Section';
import { Text } from '@astryxdesign/core/Text';
import { VStack } from '@astryxdesign/core/VStack';
import { capabilities, type ProjectCategory } from '../data';

interface CapabilitiesProps {
  onSelectCategory: (category: ProjectCategory) => void;
}

export default function Capabilities({ onSelectCategory }: CapabilitiesProps) {
  const handleSelect = (targetFilter: ProjectCategory) => {
    onSelectCategory(targetFilter);
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <Section
      id="capabilities"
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
              01 · WHAT I BUILD
            </Text>
            <Heading level={2} type="display-3" weight="medium">
              Capabilities
            </Heading>
          </VStack>
          <Text type="code" size="sm" color="secondary">
            ~/capabilities · {capabilities.length} pillars
          </Text>
        </HStack>

        <Grid columns={{ minWidth: 320, max: 2 }} gap={3} align="stretch">
          {capabilities.map((cap, index) => (
            <ClickableCard
              key={cap.id}
              label={`${cap.title} — filter systems`}
              padding={5}
              height="100%"
              onClick={() => handleSelect(cap.targetFilter)}
            >
              <VStack gap={2} height="100%" vAlign="between">
                <VStack gap={2}>
                  <HStack hAlign="between" vAlign="center" gap={2}>
                    <Text type="code" size="xsm" color="accent" weight="medium">
                      {`[0${index + 1}]`}
                    </Text>
                    <Text type="code" size="xsm" color="secondary">
                      {cap.subtitle}
                    </Text>
                  </HStack>

                  <Heading level={3} weight="semibold">
                    {cap.title}
                  </Heading>

                  <Text type="body" size="sm" color="secondary">
                    {cap.description}
                  </Text>

                  <VStack gap={1} paddingBlockStart={0.5}>
                    {cap.highlights.map((item) => (
                      <Text key={item} type="supporting" size="xsm" color="secondary">
                        {`▸ ${item}`}
                      </Text>
                    ))}
                  </VStack>
                </VStack>

                <HStack gap={1} vAlign="center" paddingBlockStart={1}>
                  <Text type="code" size="xsm" color="accent" weight="medium">
                    Filter systems
                  </Text>
                  <ArrowRight size={13} className="text-accent" />
                </HStack>
              </VStack>
            </ClickableCard>
          ))}
        </Grid>
      </VStack>
    </Section>
  );
}
