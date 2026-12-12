import type { ProjectFields, ProjectStatus } from "./projectFields";

const examples: [string, string, ProjectStatus, number][] = [
  [
    "Alpine journal",
    "Collect field notes and photographs from the trail.",
    "active",
    5,
  ],
  [
    "Studio identity",
    "Choose a typeface and refine the new wordmark.",
    "planned",
    18,
  ],
  [
    "Spring collection",
    "Prepare the lookbook for the new season.",
    "active",
    10,
  ],
  [
    "Customer interviews",
    "Summarize the first round of feedback.",
    "completed",
    -3,
  ],
  ["Field guide", "Illustrate the regional flora and fauna.", "planned", 24],
  [
    "Website launch",
    "Review the mobile layout and publish the site.",
    "active",
    3,
  ],
  [
    "Design library",
    "Document the shared components and color palette.",
    "completed",
    -7,
  ],
  [
    "Monthly dispatch",
    "Draft the first issue of the newsletter.",
    "planned",
    12,
  ],
];

export function demoProjects(now: number): ProjectFields[] {
  return examples.map(([name, description, status, days]) => ({
    name,
    description,
    status,
    dueDate: new Date(now + days * 86_400_000).toISOString().slice(0, 10),
  }));
}
