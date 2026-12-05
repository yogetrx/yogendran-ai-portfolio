import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CERTIFICATIONS,
  PROJECTS,
  PROFILE,
} from '../data/portfolio';
import {
  buildMailtoUrl,
  countCertificationsByCategory,
  filterCertifications,
  getProjectById,
  hasVerifiedLiveDemo,
  validateContactForm,
} from './portfolioLogic';

test('validateContactForm rejects empty and malformed inputs without substituting defaults', () => {
  const emptyResult = validateContactForm({
    name: '   ',
    email: '',
    topic: '',
    message: 'short',
  });
  assert.equal(emptyResult.valid, false);
  assert.ok(emptyResult.errors.name);
  assert.ok(emptyResult.errors.email);
  assert.ok(emptyResult.errors.topic);
  assert.ok(emptyResult.errors.message);

  const badEmail = validateContactForm({
    name: 'Alex Rivera',
    email: 'not-an-email',
    topic: 'AI Engineer Role',
    message: 'Interested in discussing an Applied AI Engineer opportunity.',
  });
  assert.equal(badEmail.valid, false);
  assert.ok(badEmail.errors.email);
  assert.equal(badEmail.errors.name, undefined);
});

test('validateContactForm accepts complete valid contact payload', () => {
  const result = validateContactForm({
    name: 'Priya Sharma',
    email: 'priya@example.com',
    topic: 'Forward Deployed Engineer Role',
    message: 'We would love to connect regarding a Forward Deployed AI Engineer role.',
  });
  assert.equal(result.valid, true);
  assert.deepEqual(result.errors, {});
});

test('buildMailtoUrl encodes recipient, subject, and message cleanly', () => {
  const url = buildMailtoUrl(PROFILE.email, {
    name: 'Priya Sharma',
    email: 'priya@example.com',
    topic: 'AI Engineering Opportunity',
    message: 'Let us discuss multi-agent workflows on Azure.',
  });
  assert.ok(url.startsWith(`mailto:${PROFILE.email}?`));
  assert.ok(url.includes('AI%20Engineering%20Opportunity'));
  assert.ok(url.includes('Priya%20Sharma'));
  assert.ok(url.includes('multi-agent%20workflows'));
});

test('certification filtering matches exact resume counts across all 5 categories', () => {
  assert.equal(filterCertifications(CERTIFICATIONS, 'All').length, 14);
  const counts = countCertificationsByCategory(CERTIFICATIONS);
  assert.equal(counts['Microsoft & AI'], 4);
  assert.equal(counts['Cloud & AWS'], 3);
  assert.equal(counts['Software Development'], 1);
  assert.equal(counts['Networking & Cybersecurity'], 4);
  assert.equal(counts['Other Technical'], 2);

  const microsoftItems = filterCertifications(CERTIFICATIONS, 'Microsoft & AI');
  assert.ok(
    microsoftItems.some(
      (c) => c.title === 'Microsoft Certified: Multi-Agent AI Solutions Expert',
    ),
  );
});

test('project lookup and verified live demo check work for all 3 featured projects', () => {
  assert.equal(PROJECTS.length, 3);
  const cloudOps = getProjectById(PROJECTS, 'cloudops-swarm');
  assert.ok(cloudOps);
  assert.equal(hasVerifiedLiveDemo(cloudOps), true);
  assert.equal(
    cloudOps.githubUrl,
    'https://github.com/yogetrx/CloudOps-Swarm',
  );
  assert.equal(getProjectById(PROJECTS, 'nonexistent'), null);
});
