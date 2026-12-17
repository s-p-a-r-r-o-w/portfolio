import { Card } from '@astryxdesign/core/Card';
import { Divider } from '@astryxdesign/core/Divider';
import { HStack } from '@astryxdesign/core/HStack';
import { Heading } from '@astryxdesign/core/Heading';
import { List, ListItem } from '@astryxdesign/core/List';
import { Section } from '@astryxdesign/core/Section';
import { Text } from '@astryxdesign/core/Text';
import { VStack } from '@astryxdesign/core/VStack';
import { experience } from '../data';

export default function Experience() {
  return (
    <Section
      id="experience"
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
              03 · TRACK RECORD
            </Text>
            <Heading level={2} type="display-3" weight="medium">
              Experience
            </Heading>
          </VStack>
          <Text type="code" size="sm" color="secondary" hasTabularNumbers>
            ~/experience · 5 yrs
          </Text>
        </HStack>

        <VStack gap={3}>
          {experience.map((item) => (
            <Card key={`${item.company}-${item.role}`} padding={5}>
              <VStack gap={3}>
                <HStack hAlign="between" vAlign="start" wrap="wrap" gap={2}>
                  <VStack gap={0.5}>
                    <Heading level={3} weight="semibold">
                      {item.role}
                    </Heading>
                    <HStack gap={1.5} wrap="wrap" vAlign="center">
                      <Text type="code" size="sm" color="accent" weight="medium">
                        {item.company}
                      </Text>
                      <Text type="supporting" size="sm" color="secondary">
                        {`· ${item.location}`}
                      </Text>
                    </HStack>
                  </VStack>
                  <Text type="code" size="sm" color="secondary" hasTabularNumbers>
                    {item.period}
                  </Text>
                </HStack>

                <Divider />

                <List density="compact" edge="flush">
                  {item.points.map((point) => (
                    <ListItem
                      key={point}
                      align="first-line"
                      startContent={
                        <Text type="code" size="xsm" color="accent">
                          ▸
                        </Text>
                      }
                      label={
                        <Text type="body" size="sm" color="secondary">
                          {point}
                        </Text>
                      }
                    />
                  ))}
                </List>
              </VStack>
            </Card>
          ))}
        </VStack>
      </VStack>
    </Section>
  );
}
