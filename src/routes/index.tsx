// src/routes/index.tsx
import { createFileRoute } from '@tanstack/react-router';
import { LandingPage } from '@/components/LandingPage'; 

export const Route = createFileRoute('/')({
  component: LandingPage,
  head: () => ({
    meta: [
      { title: 'Creativa – AI Creative Workspace' },
      { name: 'description', content: "The world's most cinematic AI creative workspace." },
    ],
  }),
});