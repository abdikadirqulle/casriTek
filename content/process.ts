/**
 * Our approach, from the company profile. The details adapt to each project —
 * a website, a software application, a publication or a consultancy assignment.
 */
export const process: readonly {
  step: string
  name: string
  body: string
}[] = [
  {
    step: "01",
    name: "Discover",
    body: "We understand your goals, audience, needs and existing challenges.",
  },
  {
    step: "02",
    name: "Plan & design",
    body: "We define the scope, agree on deliverables and set the solution or creative direction.",
  },
  {
    step: "03",
    name: "Develop & create",
    body: "We build the solution or produce the content and design, sharing progress and gathering feedback.",
  },
  {
    step: "04",
    name: "Review & refine",
    body: "We test functionality, review content and design, and refine the work with you.",
  },
  {
    step: "05",
    name: "Deliver & empower",
    body: "We deliver the approved outputs, provide training and documentation, and agree any follow-up.",
  },
]
