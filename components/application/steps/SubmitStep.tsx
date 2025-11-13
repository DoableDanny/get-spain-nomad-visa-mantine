"use client";

import { Title, Text, Stack, Paper, Alert, Button, List, ThemeIcon } from "@mantine/core";
import { IconCheck, IconX, IconAlertCircle } from "@tabler/icons-react";

interface SubmitStepProps {
  workContractComplete: boolean;
  companyCertComplete: boolean;
  degreeProofComplete: boolean;
  criminalRecordComplete: boolean;
  onSubmit: () => void;
  isSubmitting: boolean;
}

export default function SubmitStep({
  workContractComplete,
  companyCertComplete,
  degreeProofComplete,
  criminalRecordComplete,
  onSubmit,
  isSubmitting,
}: SubmitStepProps) {
  const allComplete =
    workContractComplete &&
    companyCertComplete &&
    degreeProofComplete &&
    criminalRecordComplete;

  const steps = [
    { name: "Work Contract", complete: workContractComplete },
    { name: "Company Certificate", complete: companyCertComplete },
    { name: "Degree/Expertise Proof", complete: degreeProofComplete },
    { name: "Criminal Record", complete: criminalRecordComplete },
  ];

  return (
    <Stack gap="xl">
      <div>
        <Title order={2} mb="md">
          Submit Application
        </Title>
        <Text c="dimmed" mb="xl">
          Review your application and submit all documents to your lawyer
        </Text>
      </div>

      <Paper withBorder p="xl">
        <Title order={4} mb="md">
          Application Checklist
        </Title>
        <List spacing="md" size="sm">
          {steps.map((step) => (
            <List.Item
              key={step.name}
              icon={
                <ThemeIcon
                  color={step.complete ? "green" : "red"}
                  size={24}
                  radius="xl"
                >
                  {step.complete ? <IconCheck size={16} /> : <IconX size={16} />}
                </ThemeIcon>
              }
            >
              <Text fw={step.complete ? 600 : 400}>{step.name}</Text>
            </List.Item>
          ))}
        </List>
      </Paper>

      {!allComplete && (
        <Alert icon={<IconAlertCircle />} title="Incomplete Application" color="yellow">
          Please complete all required steps before submitting your application. Missing documents
          are marked with a red X above.
        </Alert>
      )}

      {allComplete && (
        <Alert icon={<IconCheck />} title="Ready to Submit" color="green">
          All required documents have been uploaded. You can now submit your application for review.
        </Alert>
      )}

      <Button
        size="lg"
        onClick={onSubmit}
        disabled={!allComplete}
        loading={isSubmitting}
      >
        Submit Application
      </Button>

      <Text size="sm" c="dimmed">
        After submission, your assigned lawyer will review all documents and contact you with next steps.
        You will be notified via email once the review is complete.
      </Text>
    </Stack>
  );
}
