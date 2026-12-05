import type {
  CertificationCategory,
  CertificationItem,
  ProjectCaseStudy,
} from '../data/portfolio';

export interface ContactFormValues {
  name: string;
  email: string;
  topic: string;
  message: string;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ContactFormValues, string>>;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactForm(
  values: ContactFormValues,
): ContactValidationResult {
  const errors: Partial<Record<keyof ContactFormValues, string>> = {};
  const trimmedName = values.name.trim();
  const trimmedEmail = values.email.trim();
  const trimmedMessage = values.message.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  if (!trimmedEmail) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.topic.trim()) {
    errors.topic = 'Please choose an inquiry topic.';
  }

  if (trimmedMessage.length < 15) {
    errors.message =
      'Please include a brief message (at least 15 characters) with context about your role or project.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildMailtoUrl(
  recipientEmail: string,
  values: ContactFormValues,
): string {
  const subject = `[Portfolio Inquiry] ${values.topic.trim() || 'AI Engineering'} — ${values.name.trim()}`;
  const bodyLines = [
    `Name: ${values.name.trim()}`,
    `Email: ${values.email.trim()}`,
    `Topic: ${values.topic.trim()}`,
    '',
    values.message.trim(),
  ];
  const params = new URLSearchParams({
    subject,
    body: bodyLines.join('\n'),
  });
  return `mailto:${recipientEmail}?${params.toString().replace(/\+/g, '%20')}`;
}

export function filterCertifications(
  items: readonly CertificationItem[],
  category: CertificationCategory,
): CertificationItem[] {
  if (category === 'All') {
    return [...items];
  }
  return items.filter((item) => item.category === category);
}

export function countCertificationsByCategory(
  items: readonly CertificationItem[],
): Record<CertificationCategory, number> {
  const counts: Record<CertificationCategory, number> = {
    All: items.length,
    'Microsoft & AI': 0,
    'Cloud & AWS': 0,
    'Software Development': 0,
    'Networking & Cybersecurity': 0,
    'Other Technical': 0,
  };
  for (const item of items) {
    counts[item.category] += 1;
  }
  return counts;
}

export function getProjectById(
  projects: readonly ProjectCaseStudy[],
  id: string | null,
): ProjectCaseStudy | null {
  if (!id) return null;
  return projects.find((project) => project.id === id) ?? null;
}

export function hasVerifiedLiveDemo(project: ProjectCaseStudy): boolean {
  return Boolean(
    project.liveDemoUrl &&
      /^https:\/\/[a-z0-9.-]+/i.test(project.liveDemoUrl.trim()),
  );
}
