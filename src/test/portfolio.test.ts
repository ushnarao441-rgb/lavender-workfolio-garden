import { describe, expect, it } from 'vitest';
import { portfolio, safeWebUrl, emailLink, validateContact } from '@/data/portfolio';

describe('Portfolio honesty and form rules', () => {
  it('uses only the supplied education facts', () => {
    expect(portfolio.education).toEqual({ program: 'BS Cyber Security', semester: 'First Semester' });
  });
  it('does not invent project or social URLs', () => {
    expect(portfolio.projects.every(project => project.placeholder && project.url === '' && project.githubUrl === '')).toBe(true);
    expect(portfolio.contact).toMatchObject({ email: '', linkedinUrl: '', githubUrl: '', formEndpoint: '' });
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