import { Divider } from '@astryxdesign/core/Divider';
import { HStack } from '@astryxdesign/core/HStack';
import { Link } from '@astryxdesign/core/Link';
import { Section } from '@astryxdesign/core/Section';
import { Text } from '@astryxdesign/core/Text';
import { VStack } from '@astryxdesign/core/VStack';
import { profile } from '../data';

export default function Footer() {
  return (
    <Section
      variant="transparent"
      maxWidth={1120}
      paddingBlock={5}
      paddingInline={4}
      className="mx-auto"
    >
      <VStack as="footer" gap={4}>
        <Divider />
        <HStack hAlign="between" vAlign="center" wrap="wrap" gap={3}>
          <Text type="code" size="xsm" color="secondary" hasTabularNumbers>
            {`© ${new Date().getFullYear()} ${profile.name} · Built with Astryx`}
          </Text>
          <HStack gap={3} wrap="wrap">
            <Link href={`mailto:${profile.email}`} type="code" size="xsm" color="secondary">
              Email
            </Link>
            <Link href={profile.linkedin} isExternalLink type="code" size="xsm" color="secondary">
              LinkedIn
            </Link>
            <Link href={profile.github} isExternalLink type="code" size="xsm" color="secondary">
              GitHub
            </Link>
            <Link href={profile.resumeUrl} target="_blank" rel="noreferrer" type="code" size="xsm" color="secondary">
              Resume PDF
            </Link>
          </HStack>
        </HStack>
      </VStack>
    </Section>
  );
}
