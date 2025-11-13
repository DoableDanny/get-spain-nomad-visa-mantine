"use client";

import { Title, Text, Stack, Paper, Alert, Checkbox, Button } from "@mantine/core";
import { IconInfoCircle } from "@tabler/icons-react";
import FileUpload from "../FileUpload";
import Timeline from "../Timeline";

interface CompanyCertificateStepProps {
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

export default function CompanyCertificateStep({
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
}: CompanyCertificateStepProps) {
  return (
    <Stack gap="xl">
      <div>
        <Title order={2} mb="md">
          Company Certificate
        </Title>
        <Text c="dimmed" mb="xl">
          Upload your company certificate of incorporation or good standing
        </Text>
      </div>

      <Alert icon={<IconInfoCircle />} title="Requirements" color="blue">
        <Stack gap="xs">
          <Text size="sm">• Certificate must state the incorporation date</Text>
          <Text size="sm">• Can be certificate of incorporation or certificate of good standing</Text>
          <Text size="sm">• Company must be at least 1 year old</Text>
          <Text size="sm">• Document must be apostilled</Text>
          <Text size="sm">• Document must be sworn translated</Text>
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
