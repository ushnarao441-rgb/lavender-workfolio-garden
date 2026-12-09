export type Project = {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  url: string;
  githubUrl: string;
  placeholder: boolean;
  details?: string;
  showDetails: boolean;
  status: 'Completed' | 'In progress' | 'Project';
  illustration: 'laptop' | 'shield' | 'code';
};

export const portfolio = {
  name: 'Ushna Dilshad',
  title: 'First Semester BS Cyber Security Student',
  welcome: 'Welcome to my little corner of the internet',
  introduction: 'Beginning my journey in technology and cybersecurity, one new idea at a time. Curious by nature, inspired by learning, and excited for what comes next.',
  about: [
    'Hi, I’m Ushna — a first-semester BS Cyber Security student at the beginning of my journey in technology. I’m exploring the foundations of programming and discovering the world of cybersecurity.',
    'I believe every small step is a chance to grow. Beyond the screen, you’ll find me enjoying a good book, sports, horse riding, or music.',
  ],
  interests: ['Reading books', 'Sports', 'Horse riding', 'Music'],
  education: { program: 'BS Cyber Security', semester: 'First Semester' },
  skills: [
    { category: 'Programming & Development', icon: 'code', entries: ['C++ Programming', 'HTML', 'CSS'] },
    { category: 'Cybersecurity Skills', icon: 'cyber', entries: ['Basic Linux Commands', 'Wireshark'] },
    { category: 'Creative Skills', icon: 'creative', entries: ['Basic Editing Skills'] },
    { category: 'Personal & Professional Skills', icon: 'personal', entries: ['Time Management', 'Problem Solving'] },
  ],
  projects: [
    { id: 'project-1', title: 'Phishing Email Risk Scorer', description: 'A completed console-based project for scoring phishing email risk.', technologies: ['C++', 'Console-based project'], url: '', githubUrl: '', placeholder: false, showDetails: true, details: 'In this project, an email is checked to see whether it is safe, suspicious or phishing. A report is made based on the rules I set that define a phishing email, and each email receives a score at the end. I used C++ to make this project.', status: 'Completed', illustration: 'code' },
    { id: 'project-2', title: 'Trekit', description: 'A travel agency website.', technologies: ['HTML', 'CSS', 'JavaScript'], url: '', githubUrl: '', placeholder: false, showDetails: true, details: 'We used HTML, CSS and JavaScript to make this website. The website offers short tours with multiple facilities, and our main focus is the northern areas.', status: 'Project', illustration: 'laptop' },
    { id: 'project-3', title: 'PhishingGuard', description: 'A phishing email detector website, currently in progress.', technologies: ['Cybersecurity website'], url: '', githubUrl: '', placeholder: false, showDetails: false, status: 'In progress', illustration: 'shield' },
  ] satisfies Project[],
  activities: [
    { title: 'Cyber Security Workshops', description: 'Attended workshops on cyber security, ethical hacking, penetration testing, and the basics of cyber security.', icon: 'workshop' },
    { title: 'PCC Events at Air University', description: 'Attended PCC events held at Air University.', icon: 'event' },
    { title: 'CTF (Capture the Flag) Competition', description: 'Participated in a Capture the Flag competition.', icon: 'flag' },
  ] as const,
  showAchievements: false,
  achievement: { title: 'A space for future milestones', description: 'Placeholder: add your real achievements or certifications here. No achievements or certifications have been provided yet.' },
  contact: {
    introduction: 'A conversation, a shared idea, or a new learning opportunity — I’d love to connect.',
    email: 'ushnadilshad123@gmail.com',
    githubUrl: 'https://github.com/ushnarao441-rgb',
    // FORM ENDPOINT: Add an HTTPS form service URL here when you are ready.
    formEndpoint: '',
  },
};

export function safeWebUrl(value: string): string | null {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' || url.protocol === 'http:' ? url.href : null;
  } catch { return null; }
}

export function emailLink(value: string): string | null {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? `mailto:${value}` : null;
}

export type ContactValues = { name: string; email: string; message: string };
export function validateContact(values: ContactValues): Partial<Record<keyof ContactValues, string>> {
  const errors: Partial<Record<keyof ContactValues, string>> = {};
  if (!values.name.trim()) errors.name = 'Please enter your name.';
  if (!emailLink(values.email.trim())) errors.email = 'Please enter a valid email address.';
  if (!values.message.trim()) errors.message = 'Please enter a message.';
  return errors;
}