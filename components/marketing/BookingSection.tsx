"use client";

import { Container, Title, Text, SimpleGrid, TextInput, Button, Stack, Paper } from "@mantine/core";
import { DatePicker } from "@mantine/dates";
import { useState } from "react";
import { notifications } from "@mantine/notifications";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function BookingSection() {
  const { data: session } = useSession();
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [loading, setLoading] = useState(false);

  const availableTimes = [
    "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
    "12:00", "12:30", "14:00", "14:30", "15:00", "15:30",
    "16:00", "16:30", "17:00", "17:30"
  ];

  const handleBooking = async () => {
    if (!name || !email || !selectedDate || !selectedTime) {
      notifications.show({
        title: "Missing Information",
        message: "Please fill in all fields and select a date and time",
        color: "red",
      });
      return;
    }

    if (!session) {
      notifications.show({
        title: "Sign In Required",
        message: "Please sign in or create an account to book a consultation",
        color: "yellow",
      });
      router.push(`/auth/signin?callbackUrl=${encodeURIComponent("/")}`);
      return;
    }

    setLoading(true);

    try {
      // Create consultation booking
      const response = await fetch("/api/consultations/book", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          date: selectedDate,
          time: selectedTime,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to create booking");
      }

      const data = await response.json();

      // Redirect to Stripe checkout
      if (data.checkoutUrl) {
        window.location.href = data.checkoutUrl;
      }
    } catch (error) {
      notifications.show({
        title: "Error",
        message: "Failed to book consultation. Please try again.",
        color: "red",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="booking" className="py-20 bg-gray-50">
      <Container size="xl">
        <Stack align="center" gap="xl" mb="xl">
          <Title order={2} size="2.5rem" fw={700} ta="center">
            Book Your Consultation
          </Title>
          <Text size="lg" c="dimmed" ta="center" className="max-w-2xl">
            Schedule a 30-minute consultation with one of our expert immigration lawyers
            for just €30. Get personalized guidance for your visa application.
          </Text>
        </Stack>

        <Paper shadow="md" p="xl" radius="md" className="max-w-4xl mx-auto">
          <SimpleGrid cols={{ base: 1, md: 2 }} spacing="xl">
            <Stack gap="md">
              <TextInput
                label="Full Name"
                placeholder="Your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
              <TextInput
                label="Email"
                placeholder="your@email.com"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <DatePicker
                label="Select Date"
                placeholder="Pick a date"
                value={selectedDate}
                onChange={setSelectedDate}
                minDate={new Date()}
                excludeDate={(date) => date.getDay() === 0 || date.getDay() === 6}
              />
            </Stack>

            <Stack gap="md">
              <Text fw={600} size="sm">
                Available Time Slots
              </Text>
              <div className="grid grid-cols-3 gap-2">
                {availableTimes.map((time) => (
                  <Button
                    key={time}
                    variant={selectedTime === time ? "filled" : "outline"}
                    size="sm"
                    onClick={() => setSelectedTime(time)}
                  >
                    {time}
                  </Button>
                ))}
              </div>
              {selectedDate && selectedTime && (
                <Paper p="md" withBorder className="bg-blue-50">
                  <Text size="sm" fw={600} mb="xs">
                    Selected Appointment
                  </Text>
                  <Text size="sm">
                    {selectedDate.toLocaleDateString("en-US", {
                      weekday: "long",
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </Text>
                  <Text size="sm">{selectedTime}</Text>
                  <Text size="sm" fw={600} mt="xs">
                    Price: €30
                  </Text>
                </Paper>
              )}
              <Button
                size="lg"
                fullWidth
                onClick={handleBooking}
                loading={loading}
                disabled={!name || !email || !selectedDate || !selectedTime}
              >
                Proceed to Payment
              </Button>
            </Stack>
          </SimpleGrid>
        </Paper>
      </Container>
    </div>
  );
}
