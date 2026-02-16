import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/')({
  component: Home,
});

function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center p-8">
      <div className="max-w-lg space-y-4 text-center">
        <h1 className="text-4xl font-bold tracking-tight">Welcome</h1>
        <p className="text-muted-foreground">
          TanStack Router + Hono + tRPC starter. Edit{' '}
          <code className="rounded bg-muted px-1.5 py-0.5 text-sm font-mono">
            src/routes/index.tsx
          </code>{' '}
          to get started.
        </p>
      </div>
    </div>
  );
}
