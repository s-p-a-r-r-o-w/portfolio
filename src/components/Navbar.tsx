import { FileText, Moon, Sun } from 'lucide-react';
import { Button } from '@astryxdesign/core/Button';
import { HStack } from '@astryxdesign/core/HStack';
import { TopNav, TopNavHeading, TopNavItem } from '@astryxdesign/core/TopNav';
import { profile } from '../data';

interface NavbarProps {
  mode: 'dark' | 'light';
  onToggleMode: () => void;
}

const NAV_LINKS = [
  { label: '~/capabilities', href: '#capabilities' },
  { label: '~/systems', href: '#projects' },
  { label: '~/experience', href: '#experience' },
  { label: '~/stack', href: '#skills' },
  { label: '~/contact', href: '#contact' },
];

export default function Navbar({ mode, onToggleMode }: NavbarProps) {
  return (
    <TopNav
      label="Primary navigation"
      heading={<TopNavHeading heading="saravanan.work" headingHref="#top" />}
      startContent={
        <>
          {NAV_LINKS.map((item) => (
            <TopNavItem key={item.href} label={item.label} href={item.href} />
          ))}
        </>
      }
      endContent={
        <HStack gap={1.5} vAlign="center">
          <Button
            variant="secondary"
            size="sm"
            label="Resume PDF"
            href={profile.resumeUrl}
            target="_blank"
            rel="noreferrer"
            icon={<FileText size={14} />}
          />
          <Button
            isIconOnly
            variant="ghost"
            size="sm"
            label={mode === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            icon={mode === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            onClick={onToggleMode}
          />
        </HStack>
      }
    />
  );
}
