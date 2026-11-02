import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/quiz/$topicId")({
  beforeLoad: () => {
    throw redirect({ to: "/quiz", statusCode: 301 });
  },
});
