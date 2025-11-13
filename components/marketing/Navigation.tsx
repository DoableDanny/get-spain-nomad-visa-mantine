"use client";

import { Container, Group, Button } from "@mantine/core";
import { useSession, signOut } from "next-auth/react";
import Link from "next/link";

export default function Navigation() {
  const { data: session } = useSession();

  return (
    <nav className="border-b bg-white">
      <Container size="xl" py="md">
        <Group justify="space-between">
          <Link href="/" className="text-2xl font-bold text-blue-600">
            Spain Digital Nomad Visa
          </Link>

          <Group>
            <Link href="/#features">
              <Button variant="subtle">Features</Button>
            </Link>
            <Link href="/#booking">
              <Button variant="subtle">Book Consultation</Button>
            </Link>
            <Link href="/blog">
              <Button variant="subtle">Blog</Button>
            </Link>
            {session ? (
              <>
                <Link href="/app">
                  <Button variant="filled">My Application</Button>
                </Link>
                <Button variant="outline" onClick={() => signOut()}>
                  Sign Out
                </Button>
              </>
            ) : (
              <>
                <Link href="/auth/signin">
                  <Button variant="outline">Sign In</Button>
                </Link>
                <Link href="/auth/signup">
                  <Button variant="filled">Get Started</Button>
                </Link>
              </>
            )}
          </Group>
        </Group>
      </Container>
    </nav>
  );
}
