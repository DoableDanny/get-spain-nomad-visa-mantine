"use client";

import { useEffect, useState } from "react";
import { Container, Title, Paper, Group, Button, Loader, Center } from "@mantine/core";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { notifications } from "@mantine/notifications";
import ApplicationStepper from "@/components/application/ApplicationStepper";
import WorkContractStep from "@/components/application/steps/WorkContractStep";
import CompanyCertificateStep from "@/components/application/steps/CompanyCertificateStep";
import DegreeExpertiseStep from "@/components/application/steps/DegreeExpertiseStep";
import CriminalRecordStep from "@/components/application/steps/CriminalRecordStep";
import SubmitStep from "@/components/application/steps/SubmitStep";

export default function ApplicationPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const [loading, setLoading] = useState(true);
  const [application, setApplication] = useState<any>(null);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/auth/signin");
    } else if (status === "authenticated") {
      fetchApplication();
    }
  }, [status]);

  const fetchApplication = async () => {
    try {
      const response = await fetch("/api/applications/current");
      if (response.ok) {
        const data = await response.json();
        setApplication(data);
        setCurrentStep(data.currentStep || 0);
      } else {
        // Create new application
        const createResponse = await fetch("/api/applications", {
          method: "POST",
        });
        if (createResponse.ok) {
          const newApp = await createResponse.json();
          setApplication(newApp);
        }
      }
    } catch (error) {
      notifications.show({
        title: "Error",
        message: "Failed to load application",
        color: "red",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = async (file: File, documentType: string) => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("documentType", documentType);
    formData.append("applicationId", application.id);

    try {
      const response = await fetch("/api/documents/upload", {
        method: "POST",
        body: formData,
      });

      if (response.ok) {
        await fetchApplication();
        notifications.show({
          title: "Success",
          message: "Document uploaded successfully",
          color: "green",
        });
      }
    } catch (error) {
      notifications.show({
        title: "Error",
        message: "Failed to upload document",
        color: "red",
      });
    }
  };

  const handleAddNote = async (content: string) => {
    try {
      const response = await fetch("/api/notes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          applicationId: application.id,
          content,
        }),
      });

      if (response.ok) {
        await fetchApplication();
      }
    } catch (error) {
      throw error;
    }
  };

  const handleTranslationToggle = async (documentType: string, needsTranslation: boolean) => {
    // Update document translation status
    await fetchApplication();
  };

  const handleRequestTranslation = async (documentType: string) => {
    notifications.show({
      title: "Translation Requested",
      message: "Your lawyer will provide a quote soon",
      color: "blue",
    });
  };

  const handleProofTypeChange = async (type: "degree" | "employment") => {
    // Update application with proof type
    await fetchApplication();
  };

  const handleSubmit = async () => {
    try {
      const response = await fetch(`/api/applications/${application.id}/submit`, {
        method: "POST",
      });

      if (response.ok) {
        notifications.show({
          title: "Application Submitted",
          message: "Your application has been submitted for review",
          color: "green",
        });
        router.push("/app/success");
      }
    } catch (error) {
      notifications.show({
        title: "Error",
        message: "Failed to submit application",
        color: "red",
      });
    }
  };

  if (loading || !application) {
    return (
      <Center h="100vh">
        <Loader size="xl" />
      </Center>
    );
  }

  const renderCurrentStep = () => {
    const commonProps = {
      applicationId: application.id,
      notes: application.notes || [],
      onAddNote: handleAddNote,
    };

    switch (currentStep) {
      case 0:
        return (
          <WorkContractStep
            {...commonProps}
            currentFile={application.documents?.find((d: any) => d.type === "WORK_CONTRACT")?.fileName}
            isTranslated={false}
            needsTranslation={false}
            translationRequested={false}
            onFileUpload={(file) => handleFileUpload(file, "WORK_CONTRACT")}
            onTranslationToggle={(val) => handleTranslationToggle("WORK_CONTRACT", val)}
            onRequestTranslation={() => handleRequestTranslation("WORK_CONTRACT")}
          />
        );
      case 1:
        return (
          <CompanyCertificateStep
            {...commonProps}
            currentFile={application.documents?.find((d: any) => d.type === "COMPANY_CERTIFICATE")?.fileName}
            isTranslated={false}
            needsTranslation={false}
            translationRequested={false}
            onFileUpload={(file) => handleFileUpload(file, "COMPANY_CERTIFICATE")}
            onTranslationToggle={(val) => handleTranslationToggle("COMPANY_CERTIFICATE", val)}
            onRequestTranslation={() => handleRequestTranslation("COMPANY_CERTIFICATE")}
          />
        );
      case 2:
        return (
          <DegreeExpertiseStep
            {...commonProps}
            proofType={null}
            currentFile={application.documents?.find((d: any) =>
              d.type === "DEGREE_CERTIFICATE" || d.type === "PROOF_OF_EMPLOYMENT"
            )?.fileName}
            isTranslated={false}
            needsTranslation={false}
            translationRequested={false}
            onProofTypeChange={handleProofTypeChange}
            onFileUpload={(file) => handleFileUpload(file, "DEGREE_CERTIFICATE")}
            onTranslationToggle={(val) => handleTranslationToggle("DEGREE_CERTIFICATE", val)}
            onRequestTranslation={() => handleRequestTranslation("DEGREE_CERTIFICATE")}
          />
        );
      case 3:
        return (
          <CriminalRecordStep
            {...commonProps}
            currentFile={application.documents?.find((d: any) => d.type === "CRIMINAL_RECORD")?.fileName}
            isTranslated={false}
            needsTranslation={false}
            translationRequested={false}
            onFileUpload={(file) => handleFileUpload(file, "CRIMINAL_RECORD")}
            onTranslationToggle={(val) => handleTranslationToggle("CRIMINAL_RECORD", val)}
            onRequestTranslation={() => handleRequestTranslation("CRIMINAL_RECORD")}
          />
        );
      case 4:
        return (
          <SubmitStep
            workContractComplete={application.workContractComplete}
            companyCertComplete={application.companyCertComplete}
            degreeProofComplete={application.degreeProofComplete}
            criminalRecordComplete={application.criminalRecordComplete}
            onSubmit={handleSubmit}
            isSubmitting={false}
          />
        );
      default:
        return null;
    }
  };

  return (
    <Container size="xl" py="xl">
      <Title order={1} mb="xl">
        Spain Digital Nomad Visa Application
      </Title>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-1">
          <Paper withBorder p="md" className="sticky top-4">
            <ApplicationStepper
              activeStep={currentStep}
              workContractComplete={application.workContractComplete}
              companyCertComplete={application.companyCertComplete}
              degreeProofComplete={application.degreeProofComplete}
              criminalRecordComplete={application.criminalRecordComplete}
            />
          </Paper>
        </div>

        <div className="lg:col-span-3">
          {renderCurrentStep()}

          <Group justify="space-between" mt="xl">
            <Button
              variant="outline"
              onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
              disabled={currentStep === 0}
            >
              Previous
            </Button>
            <Button
              onClick={() => setCurrentStep(Math.min(4, currentStep + 1))}
              disabled={currentStep === 4}
            >
              Next
            </Button>
          </Group>
        </div>
      </div>
    </Container>
  );
}
