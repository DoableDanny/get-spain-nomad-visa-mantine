"use client";

import { Timeline as MantineTimeline, Text, Paper, Textarea, Button, Stack } from "@mantine/core";
import { IconMessage, IconUser } from "@tabler/icons-react";
import { useState } from "react";
import { notifications } from "@mantine/notifications";

interface TimelineNote {
  id: string;
  content: string;
  authorName: string;
  isLawyer: boolean;
  createdAt: string;
}

interface TimelineProps {
  notes: TimelineNote[];
  applicationId: string;
  onAddNote: (content: string) => Promise<void>;
}

export default function Timeline({ notes, applicationId, onAddNote }: TimelineProps) {
  const [newNote, setNewNote] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAddNote = async () => {
    if (!newNote.trim()) {
      notifications.show({
        title: "Error",
        message: "Please enter a note",
        color: "red",
      });
      return;
    }

    setLoading(true);
    try {
      await onAddNote(newNote);
      setNewNote("");
      notifications.show({
        title: "Note Added",
        message: "Your note has been added successfully",
        color: "green",
      });
    } catch (error) {
      notifications.show({
        title: "Error",
        message: "Failed to add note",
        color: "red",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Stack gap="md" mb="xl">
        <Textarea
          placeholder="Add a note or question for your lawyer..."
          value={newNote}
          onChange={(e) => setNewNote(e.target.value)}
          minRows={3}
        />
        <Button onClick={handleAddNote} loading={loading}>
          Add Note
        </Button>
      </Stack>

      <MantineTimeline active={notes.length} bulletSize={24} lineWidth={2}>
        {notes.map((note) => (
          <MantineTimeline.Item
            key={note.id}
            bullet={note.isLawyer ? <IconUser size={12} /> : <IconMessage size={12} />}
            title={note.authorName}
          >
            <Paper p="md" withBorder className={note.isLawyer ? "bg-blue-50" : "bg-gray-50"}>
              <Text size="sm">{note.content}</Text>
              <Text size="xs" c="dimmed" mt="xs">
                {new Date(note.createdAt).toLocaleString()}
              </Text>
            </Paper>
          </MantineTimeline.Item>
        ))}
      </MantineTimeline>

      {notes.length === 0 && (
        <Text c="dimmed" ta="center" py="xl">
          No notes yet. Add a note to start the conversation with your lawyer.
        </Text>
      )}
    </div>
  );
}
