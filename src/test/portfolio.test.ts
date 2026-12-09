import { describe, expect, it } from 'vitest';
import { portfolio, safeWebUrl, emailLink, validateContact } from '@/data/portfolio';

describe('Portfolio honesty and form rules', () => {
  it('uses only the supplied education facts', () => {
    expect(portfolio.education).toEqual({ program: 'BS Cyber Security', semester: 'First Semester' });
  });
  it('uses only the supplied contact details and no LinkedIn', () => {
    expect(portfolio.contact).toMatchObject({ email: 'ushnadilshad123@gmail.com', githubUrl: 'https://github.com/ushnarao441-rgb', formEndpoint: '' });
    expect('linkedinUrl' in portfolio.contact).toBe(false);
  });
  it('does not invent project URLs', () => {
    expect(portfolio.projects.every(project => project.url === '' && project.githubUrl === '')).toBe(true);
  });
  it('records the completed console-based phishing risk scorer', () => {
    expect(portfolio.projects[0]).toMatchObject({ title: 'Phishing Email Risk Scorer', status: 'Completed', placeholder: false });
    expect(portfolio.projects[0]?.description).toContain('console-based');
  });
  it('lists the two supplied cybersecurity skills as currently developing', () => {
    const cyber = portfolio.skills.find(group => group.category === 'Cybersecurity Skills');
    expect(cyber?.entries).toEqual(['Basic Linux Commands', 'Wireshark']);
  });
  it('records Trekit without inventing its completion status', () => {
    expect(portfolio.projects[1]).toMatchObject({ title: 'Trekit', description: 'A travel agency website.', status: 'Project', placeholder: false });
  });
  it('records PhishingGuard as in progress', () => {
    expect(portfolio.projects[2]).toMatchObject({ title: 'PhishingGuard', description: 'A phishing email detector website, currently in progress.', status: 'In progress', placeholder: false });
  });
  it('hides achievements and keeps exactly three supplied projects', () => {
    expect(portfolio.showAchievements).toBe(false);
    expect(portfolio.projects).toHaveLength(3);
  });
  it('rejects empty required form fields', () => {
    expect(Object.keys(validateContact({ name: ' ', email: '', message: ' ' }))).toEqual(['name', 'email', 'message']);
  });
  it('requires a valid email', () => {
    expect(validateContact({ name: 'Visitor', email: 'invalid', message: 'Hello' }).email).toBeDefined();
    expect(validateContact({ name: 'Visitor', email: 'visitor@example.com', message: 'Hello' })).toEqual({});
  });
  it('enables only valid links and rejects dangerous protocols', () => {
    expect(safeWebUrl('')).toBeNull();
    expect(safeWebUrl('javascript:alert(1)')).toBeNull();
    expect(safeWebUrl('https://github.com/')).toBe('https://github.com/');
    expect(emailLink('')).toBeNull();
    expect(emailLink('visitor@example.com')).toBe('mailto:visitor@example.com');
  });
});