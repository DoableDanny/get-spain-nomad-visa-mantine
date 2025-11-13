"use client";

import { Title, Text, Stack, Paper, Alert, Radio, Group, Checkbox, Button } from "@mantine/core";
import { IconInfoCircle } from "@tabler/icons-react";
import FileUpload from "../FileUpload";
import Timeline from "../Timeline";
import { useState } from "react";

interface DegreeExpertiseStepProps {
  applicationId: string;
  proofType: "degree" | "employment" | null;
  currentFile?: string;
  isTranslated: boolean;
  needsTranslation: boolean;
  translationRequested: boolean;
  notes: any[];
  onProofTypeChange: (type: "degree" | "employment") => void;
  onFileUpload: (file: File) => void;
  onTranslationToggle: (needsTranslation: boolean) => void;
  onRequestTranslation: () => void;
  onAddNote: (content: string) => Promise<void>;
}

export default function DegreeExpertiseStep({
  applicationId,
  proofType,
  currentFile,
  isTranslated,
  needsTranslation,
  translationRequested,
  notes,
  onProofTypeChange,
  onFileUpload,
  onTranslationToggle,
  onRequestTranslation,
  onAddNote,
}: DegreeExpertiseStepProps) {
  return (
    <Stack gap="xl">
      <div>
        <Title order={2} mb="md">
          Degree Certificate or Proof of Expertise
        </Title>
        <Text c="dimmed" mb="xl">
          Choose how you want to prove your professional expertise
        </Text>
      </div>

      <Paper withBorder p="xl">
        <Title order={4} mb="md">
          Select Proof Type
        </Title>
        <Radio.Group
          value={proofType || ""}
          onChange={(value) => onProofTypeChange(value as "degree" | "employment")}
        >
          <Stack gap="md">
            <Radio value="degree" label="Master's Degree Certificate" />
            <Radio value="employment" label="Proof of Employment (3+ years)" />
          </Stack>
        </Radio.Group>
      </Paper>

      {proofType === "degree" && (
        <>
          <Alert icon={<IconInfoCircle />} title="Master's Degree Requirements" color="blue">
            <Stack gap="xs">
              <Text size="sm">• Must be a Master's degree certificate</Text>
              <Text size="sm">• Document must be apostilled</Text>
              <Text size="sm">• Document must be sworn translated</Text>
            </Stack>
          </Alert>

          <Paper withBorder p="xl">
            <Title order={4} mb="md">
              Upload Master's Degree Certificate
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
        </>
      )}

      {proofType === "employment" && (
        <>
          <Alert icon={<IconInfoCircle />} title="Proof of Employment Requirements" color="blue">
            <Stack gap="xs">
              <Text size="sm">• Minimum 3 years of employment contracts</Text>
              <Text size="sm">• Include invoices and proof of work</Text>
              <Text size="sm">• Documents should demonstrate professional expertise in your field</Text>
              <Text size="sm">• Documents may need to be apostilled and translated</Text>
            </Stack>
          </Alert>

          <Paper withBorder p="xl">
            <Title order={4} mb="md">
              Upload Employment Proof Documents
            </Title>
            <FileUpload onFileUpload={onFileUpload} currentFile={currentFile} />
            <Text size="sm" c="dimmed" mt="md">
              You can upload multiple documents. Please combine them into a single PDF or upload the most recent contracts.
            </Text>
          </Paper>
        </>
      )}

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
