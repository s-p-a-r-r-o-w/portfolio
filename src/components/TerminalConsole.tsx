import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowUpRight, Terminal } from 'lucide-react';
import { Button } from '@astryxdesign/core/Button';
import { Card } from '@astryxdesign/core/Card';
import { Divider } from '@astryxdesign/core/Divider';
import { HStack } from '@astryxdesign/core/HStack';
import { StatusDot } from '@astryxdesign/core/StatusDot';
import { Text } from '@astryxdesign/core/Text';
import { TextInput } from '@astryxdesign/core/TextInput';
import { VStack } from '@astryxdesign/core/VStack';
import { QUICK_PROMPTS, resolveTerminalCommand } from '../utils/terminalCommands';

interface TerminalEntry {
  id: string;
  prompt?: string;
  lines: string[];
  projectId?: string;
}

interface TerminalConsoleProps {
  onInspectProject: (projectId: string) => void;
}

const INITIAL_ENTRIES: TerminalEntry[] = [
  {
    id: 'welcome',
    lines: [
      '// system: connected to saravanan.work — ask anything or run `help`.',
      'Claude Certified Architect – Professional · 5 yrs Backend & Agentic AI.',
    ],
  },
];

export default function TerminalConsole({ onInspectProject }: TerminalConsoleProps) {
  const [entries, setEntries] = useState<TerminalEntry[]>(INITIAL_ENTRIES);
  const [input, setInput] = useState('');
  const transcriptRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = transcriptRef.current;
    if (!el || entries.length <= 1) return;
    el.scrollTop = el.scrollHeight;
  }, [entries]);

  const runCommand = (rawCommand: string) => {
    const trimmed = rawCommand.trim();
    if (!trimmed) return;

    const result = resolveTerminalCommand(trimmed);
    if (result.isClear) {
      setEntries(INITIAL_ENTRIES);
      setInput('');
      return;
    }

    setEntries((prev) => [
      ...prev,
      {
        id: `${Date.now()}-${prev.length}`,
        prompt: trimmed,
        lines: result.lines,
        projectId: result.projectId,
      },
    ]);
    setInput('');
  };

  const handleSubmit = (e: FormEvent<HTMLElement>) => {
    e.preventDefault();
    runCommand(input);
  };

  return (
    <Card padding={0} variant="default" elevation="low">
      <VStack gap={0}>
        <HStack padding={3} hAlign="between" vAlign="center">
          <HStack gap={1.5} vAlign="center">
            <Terminal size={14} className="text-accent" />
            <Text type="code" size="sm" weight="medium">
              ~/ask-saravanan.sh
            </Text>
          </HStack>
          <HStack gap={1} vAlign="center">
            <StatusDot variant="success" label="Terminal ready" />
            <Text type="code" size="xsm" color="secondary">
              ready
            </Text>
          </HStack>
        </HStack>

        <Divider />

        <VStack
          ref={transcriptRef}
          padding={3}
          gap={2}
          isScrollable
          height={240}
          aria-live="polite"
          aria-label="Interactive terminal output"
        >
          {entries.map((entry) => (
            <VStack key={entry.id} gap={1}>
              {entry.prompt && (
                <Text type="code" size="xsm" color="accent" weight="medium">
                  {`$ ${entry.prompt}`}
                </Text>
              )}
              {entry.lines.map((line, index) => (
                <Text
                  key={`${entry.id}-${index}`}
                  type="code"
                  size="xsm"
                  color={entry.prompt ? 'primary' : 'secondary'}
                >
                  {line}
                </Text>
              ))}
              {entry.projectId && (
                <HStack paddingBlockStart={0.5}>
                  <Button
                    size="sm"
                    variant="ghost"
                    label="Inspect architecture drawer"
                    icon={<ArrowUpRight size={14} />}
                    onClick={() => onInspectProject(entry.projectId!)}
                  />
                </HStack>
              )}
            </VStack>
          ))}
        </VStack>

        <Divider />

        <HStack padding={2} gap={1} wrap="wrap">
          {QUICK_PROMPTS.map((prompt) => (
            <Button
              key={prompt}
              size="sm"
              variant="ghost"
              label={prompt}
              onClick={() => runCommand(prompt)}
            />
          ))}
        </HStack>

        <Divider />

        <VStack as="form" onSubmit={handleSubmit} padding={2}>
          <HStack gap={1.5} vAlign="center">
            <TextInput
              label="Ask about Saravanan"
              isLabelHidden
              size="sm"
              placeholder="type help, systems, stack, certs..."
              value={input}
              onChange={setInput}
              width="100%"
              hasSpellCheck={false}
              autoCapitalize="none"
            />
            <Button type="submit" size="sm" variant="primary" label="run ↵" />
          </HStack>
        </VStack>
      </VStack>
    </Card>
  );
}
