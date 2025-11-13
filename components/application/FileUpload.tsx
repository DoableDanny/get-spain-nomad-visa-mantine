"use client";

import { Group, Text, rem } from "@mantine/core";
import { Dropzone, FileWithPath } from "@mantine/dropzone";
import { IconUpload, IconX, IconFile } from "@tabler/icons-react";
import { notifications } from "@mantine/notifications";

interface FileUploadProps {
  onFileUpload: (file: File) => void;
  acceptedTypes?: string[];
  currentFile?: string;
}

export default function FileUpload({
  onFileUpload,
  acceptedTypes = ["application/pdf", "image/*"],
  currentFile,
}: FileUploadProps) {
  const handleDrop = async (files: FileWithPath[]) => {
    if (files.length > 0) {
      onFileUpload(files[0]);
      notifications.show({
        title: "File Uploaded",
        message: "Your file has been uploaded successfully",
        color: "green",
      });
    }
  };

  return (
    <div>
      <Dropzone
        onDrop={handleDrop}
        onReject={() => {
          notifications.show({
            title: "Upload Failed",
            message: "Please upload a valid file",
            color: "red",
          });
        }}
        maxSize={10 * 1024 * 1024} // 10MB
        accept={acceptedTypes}
      >
        <Group justify="center" gap="xl" mih={220} style={{ pointerEvents: "none" }}>
          <Dropzone.Accept>
            <IconUpload
              style={{
                width: rem(52),
                height: rem(52),
                color: "var(--mantine-color-blue-6)",
              }}
              stroke={1.5}
            />
          </Dropzone.Accept>
          <Dropzone.Reject>
            <IconX
              style={{
                width: rem(52),
                height: rem(52),
                color: "var(--mantine-color-red-6)",
              }}
              stroke={1.5}
            />
          </Dropzone.Reject>
          <Dropzone.Idle>
            <IconFile
              style={{
                width: rem(52),
                height: rem(52),
                color: "var(--mantine-color-dimmed)",
              }}
              stroke={1.5}
            />
          </Dropzone.Idle>

          <div>
            <Text size="xl" inline>
              Drag files here or click to select
            </Text>
            <Text size="sm" c="dimmed" inline mt={7}>
              Attach PDF or image files, max 10MB
            </Text>
          </div>
        </Group>
      </Dropzone>

      {currentFile && (
        <Text size="sm" mt="md" c="blue">
          Current file: {currentFile}
        </Text>
      )}
    </div>
  );
}
