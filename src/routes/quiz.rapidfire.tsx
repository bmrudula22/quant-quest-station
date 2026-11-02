import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/quiz/rapidfire")({
  beforeLoad: () => {
    throw redirect({ to: "/quiz", statusCode: 301 });
  },
});
