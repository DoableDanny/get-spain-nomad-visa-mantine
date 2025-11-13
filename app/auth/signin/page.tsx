"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button, TextInput, Paper, Title, Container, Stack, Divider, Text } from "@mantine/core";
import { notifications } from "@mantine/notifications";

export default function SignInPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGoogleSignIn = async () => {
    try {
      await signIn("google", { callbackUrl: "/" });
    } catch (error) {
      notifications.show({
        title: "Error",
        message: "Failed to sign in with Google",
        color: "red",
      });
    }
  };

  const handleCredentialsSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if (result?.error) {
        notifications.show({
          title: "Error",
          message: "Invalid email or password",
          color: "red",
        });
      } else {
        router.push("/");
        router.refresh();
      }
    } catch (error) {
      notifications.show({
        title: "Error",
        message: "An error occurred during sign in",
        color: "red",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container size="xs" py={80}>
      <Paper shadow="md" p={30} radius="md" withBorder>
        <Title order={2} ta="center" mb="md">
          Sign In
        </Title>

        <Button
          fullWidth
          variant="default"
          onClick={handleGoogleSignIn}
          mb="md"
        >
          Continue with Google
        </Button>

        <Divider label="Or continue with email" labelPosition="center" my="lg" />

        <form onSubmit={handleCredentialsSignIn}>
          <Stack>
            <TextInput
              label="Email"
              placeholder="your@email.com"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <TextInput
              label="Password"
              placeholder="Your password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <Button type="submit" fullWidth loading={loading}>
              Sign In
            </Button>
          </Stack>
        </form>

        <Text ta="center" mt="md">
          Don&apos;t have an account?{" "}
          <a href="/auth/signup" style={{ color: "blue" }}>
            Sign up
          </a>
        </Text>
      </Paper>
    </Container>
  );
}
