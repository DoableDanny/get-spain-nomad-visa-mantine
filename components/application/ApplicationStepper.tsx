"use client";

import { Stepper } from "@mantine/core";
import { IconFileText, IconBuildingBank, IconSchool, IconShieldCheck, IconSend } from "@tabler/icons-react";

interface ApplicationStepperProps {
  activeStep: number;
  workContractComplete: boolean;
  companyCertComplete: boolean;
  degreeProofComplete: boolean;
  criminalRecordComplete: boolean;
}

export default function ApplicationStepper({
  activeStep,
  workContractComplete,
  companyCertComplete,
  degreeProofComplete,
  criminalRecordComplete,
}: ApplicationStepperProps) {
  const getStepColor = (isComplete: boolean, isCurrent: boolean) => {
    if (isComplete) return "green";
    if (isCurrent) return "blue";
    return "gray";
  };

  return (
    <Stepper
      active={activeStep}
      orientation="vertical"
      size="lg"
      className="mb-8"
    >
      <Stepper.Step
        label="Work Contract"
        description="Upload your work contract"
        icon={<IconFileText />}
        color={getStepColor(workContractComplete, activeStep === 0)}
        completedIcon={workContractComplete ? <IconFileText /> : undefined}
      />
      <Stepper.Step
        label="Company Certificate"
        description="Upload your company certificate"
        icon={<IconBuildingBank />}
        color={getStepColor(companyCertComplete, activeStep === 1)}
        completedIcon={companyCertComplete ? <IconBuildingBank /> : undefined}
      />
      <Stepper.Step
        label="Degree / Proof of Expertise"
        description="Upload your degree or employment proof"
        icon={<IconSchool />}
        color={getStepColor(degreeProofComplete, activeStep === 2)}
        completedIcon={degreeProofComplete ? <IconSchool /> : undefined}
      />
      <Stepper.Step
        label="Criminal Record"
        description="Upload your criminal record"
        icon={<IconShieldCheck />}
        color={getStepColor(criminalRecordComplete, activeStep === 3)}
        completedIcon={criminalRecordComplete ? <IconShieldCheck /> : undefined}
      />
      <Stepper.Step
        label="Submit Application"
        description="Review and submit"
        icon={<IconSend />}
        color={getStepColor(false, activeStep === 4)}
      />
    </Stepper>
  );
}
