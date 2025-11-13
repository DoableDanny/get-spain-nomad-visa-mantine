"use client";

import { Container, Title, SimpleGrid, Card, Text, ThemeIcon, Stack } from "@mantine/core";
import { IconFileCheck, IconCalendar, IconUsers, IconShieldCheck } from "@tabler/icons-react";

const features = [
  {
    icon: IconFileCheck,
    title: "Document Management",
    description: "Upload and manage all your visa documents in one secure place with real-time status tracking.",
  },
  {
    icon: IconCalendar,
    title: "Expert Consultations",
    description: "Book consultations with experienced immigration lawyers who specialize in Spanish digital nomad visas.",
  },
  {
    icon: IconUsers,
    title: "Personalized Support",
    description: "Get assigned a dedicated lawyer who will guide you through every step of the application process.",
  },
  {
    icon: IconShieldCheck,
    title: "Translation Services",
    description: "Request certified translations and apostille services for your documents directly through our platform.",
  },
];

export default function Features() {
  return (
    <div id="features" className="py-20 bg-white">
      <Container size="xl">
        <Stack align="center" gap="xl" mb="xl">
          <Title order={2} size="2.5rem" fw={700} ta="center">
            Everything You Need for Your Visa Application
          </Title>
          <Text size="lg" c="dimmed" ta="center" className="max-w-2xl">
            Our comprehensive platform streamlines the entire visa application process,
            from initial consultation to final submission.
          </Text>
        </Stack>

        <SimpleGrid cols={{ base: 1, sm: 2, md: 4 }} spacing="xl" mt={50}>
          {features.map((feature) => (
            <Card key={feature.title} shadow="sm" padding="lg" radius="md" withBorder>
              <ThemeIcon size={60} radius="md" variant="light" mb="md">
                <feature.icon size={30} />
              </ThemeIcon>
              <Text fw={600} size="lg" mb="xs">
                {feature.title}
              </Text>
              <Text size="sm" c="dimmed">
                {feature.description}
              </Text>
            </Card>
          ))}
        </SimpleGrid>
      </Container>
    </div>
  );
}
