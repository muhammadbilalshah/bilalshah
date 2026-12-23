export type CertificateCategory =
  | 'all'
  | 'university'
  | 'kanzul_madaris'
  | 'digiskills'
  | 'experience';

export interface CertificateItem {
  id: string;
  title: string;
  arabicTitle?: string;
  category: CertificateCategory;
  issuer: string;
  issueDate: string;
  grade?: string;
  credentialId?: string;
  imageUrl: string;
  description: string;
  skillsHighlighted: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  employmentType: string;
  duration: string;
  location: string;
  details: string;
  focusAreas: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  arabicDegree?: string;
  institution: string;
  duration: string;
  grade?: string;
  status?: string;
  focus: string;
  highlights: string[];
}

export interface ExpertiseItem {
  id: string;
  title: string;
  arabicTitle: string;
  description: string;
  iconName: string;
  category: 'academic' | 'pedagogy' | 'digital';
  tags: string[];
}

export interface LanguageItem {
  name: string;
  nativeName: string;
  proficiency: string;
  percentage: number;
  description: string;
}
