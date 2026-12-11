export const DEFAULT_SKILL_CATEGORIES = [
  'Programming & Tech',
  'Design & Creative',
  'Communication & Languages',
  'Data Science & AI',
  'Academics & Core Engineering',
  'Business & Marketing'
] as const;

export interface PredefinedSkill {
  name: string;
  category: string;
}

export const PREDEFINED_SKILLS: PredefinedSkill[] = [
  { name: 'Python', category: 'Programming & Tech' },
  { name: 'Web Development', category: 'Programming & Tech' },
  { name: 'React.js', category: 'Programming & Tech' },
  { name: 'Node.js', category: 'Programming & Tech' },
  { name: 'C++', category: 'Programming & Tech' },
  { name: 'Java', category: 'Programming & Tech' },
  { name: 'DSA & Algorithms', category: 'Programming & Tech' },
  { name: 'Flutter', category: 'Programming & Tech' },
  { name: 'SQL & Databases', category: 'Programming & Tech' },
  { name: 'UI/UX Design', category: 'Design & Creative' },
  { name: 'Figma', category: 'Design & Creative' },
  { name: 'Video Editing', category: 'Design & Creative' },
  { name: 'Premiere Pro', category: 'Design & Creative' },
  { name: 'Motion Graphics', category: 'Design & Creative' },
  { name: 'Canva & Pitch Decks', category: 'Design & Creative' },
  { name: 'Machine Learning', category: 'Data Science & AI' },
  { name: 'Data Analysis', category: 'Data Science & AI' },
  { name: 'Deep Learning', category: 'Data Science & AI' },
  { name: 'Excel Analytics', category: 'Data Science & AI' },
  { name: 'Spoken English', category: 'Communication & Languages' },
  { name: 'Public Speaking', category: 'Communication & Languages' },
  { name: 'German Basics', category: 'Communication & Languages' },
  { name: 'French Basics', category: 'Communication & Languages' },
  { name: '3D Modeling (CAD)', category: 'Academics & Core Engineering' },
  { name: 'Circuit Design (VLSI)', category: 'Academics & Core Engineering' },
  { name: 'Engineering Mathematics', category: 'Academics & Core Engineering' },
  { name: 'Digital Marketing', category: 'Business & Marketing' },
  { name: 'Pitch Presentation', category: 'Business & Marketing' },
  { name: 'Content Writing', category: 'Business & Marketing' }
];
