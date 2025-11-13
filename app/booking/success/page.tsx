"use client";

import { Container, Title, Text, Button, Stack, Paper } from "@mantine/core";
import { IconCheck } from "@tabler/icons-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

export default function BookingSuccessPage() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");

  return (
    <Container size="sm" py={80}>
      <Paper shadow="md" p="xl" radius="md" className="text-center">
        <Stack align="center" gap="xl">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
            <IconCheck size={48} color="green" />
          </div>
          <Title order={1}>Booking Confirmed!</Title>
          <Text size="lg" c="dimmed">
            Your consultation has been successfully booked and paid. You will receive a confirmation email shortly with the meeting details.
          </Text>
          <Text size="sm" c="dimmed">
            Booking Reference: {sessionId?.slice(0, 12)}...
          </Text>
          <Link href="/app">
            <Button size="lg">Go to Your Application</Button>
          </Link>
          <Link href="/">
            <Button variant="subtle">Return to Home</Button>
          </Link>
        </Stack>
      </Paper>
    </Container>
  );
}
