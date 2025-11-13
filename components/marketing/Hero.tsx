"use client";

import { Container, Title, Text, Button, Stack } from "@mantine/core";
import Link from "next/link";

export default function Hero() {
  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-100 py-20">
      <Container size="xl">
        <Stack align="center" gap="xl" className="text-center max-w-3xl mx-auto">
          <Title order={1} size="3.5rem" fw={800} className="text-gray-900">
            Get Your Spain Digital Nomad Visa
          </Title>
          <Text size="xl" c="dimmed" className="max-w-2xl">
            Professional immigration lawyers to help you navigate the Spain
            Digital Nomad Visa process. Book a consultation and start your
            Spanish adventure today.
          </Text>
          <div className="flex gap-4">
            <Link href="#booking">
              <Button size="lg" variant="filled">
                Book Consultation - €30
              </Button>
            </Link>
            <Link href="#features">
              <Button size="lg" variant="outline">
                Learn More
              </Button>
            </Link>
          </div>
        </Stack>
      </Container>
    </div>
  );
}
