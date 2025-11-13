"use client";

import { Title, Text, Stack, Paper, Alert, Checkbox, Button, Group } from "@mantine/core";
import { IconInfoCircle } from "@tabler/icons-react";
import FileUpload from "../FileUpload";
import Timeline from "../Timeline";
import { useState } from "react";

interface WorkContractStepProps {
  applicationId: string;
  currentFile?: string;
  isTranslated: boolean;
  needsTranslation: boolean;
  translationRequested: boolean;
  notes: any[];
  onFileUpload: (file: File) => void;
  onTranslationToggle: (needsTranslation: boolean) => void;
  onRequestTranslation: () => void;
  onAddNote: (content: string) => Promise<void>;
}

export default function WorkContractStep({
  applicationId,
  currentFile,
  isTranslated,
  needsTranslation,
  translationRequested,
  notes,
  onFileUpload,
  onTranslationToggle,
  onRequestTranslation,
  onAddNote,
}: WorkContractStepProps) {
  return (
    <Stack gap="xl">
      <div>
        <Title order={2} mb="md">
          Work Contract
        </Title>
        <Text c="dimmed" mb="xl">
          Upload your work contract that demonstrates your remote work arrangement
        </Text>
      </div>

      <Alert icon={<IconInfoCircle />} title="Requirements" color="blue">
        <Stack gap="xs">
          <Text size="sm">• Contract must be at least 3 months old</Text>
          <Text size="sm">• Must state that the freelancer is permitted to work in Spain</Text>
          <Text size="sm">• Must state monthly income of at least €3,000 per month in euros</Text>
          <Text size="sm">• Document must be apostilled if from outside the EU</Text>
        </Stack>
      </Alert>

      <Paper withBorder p="xl">
        <Title order={4} mb="md">
          Upload Document
        </Title>
        <FileUpload onFileUpload={onFileUpload} currentFile={currentFile} />

        {currentFile && (
          <Stack gap="md" mt="xl">
            <Checkbox
              label="This document needs to be sworn translated"
              checked={needsTranslation}
              onChange={(e) => onTranslationToggle(e.currentTarget.checked)}
            />

            {needsTranslation && !isTranslated && (
              <div>
                <Checkbox
                  label="Translated document uploaded"
                  checked={isTranslated}
                  disabled
                />
                {!translationRequested && (
                  <Button
                    variant="outline"
                    onClick={onRequestTranslation}
                    mt="md"
                  >
                    Request Translation Quote
                  </Button>
                )}
                {translationRequested && (
                  <Alert color="yellow" mt="md">
                    Translation quote requested. Your lawyer will provide a quote soon.
                  </Alert>
                )}
              </div>
            )}
          </Stack>
        )}
      </Paper>

      <Paper withBorder p="xl">
        <Title order={4} mb="md">
          Notes & Communication
        </Title>
        <Timeline
          notes={notes}
          applicationId={applicationId}
          onAddNote={onAddNote}
        />
      </Paper>
    </Stack>
  );
}
