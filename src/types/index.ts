// ===== TypeScript Types for CareerCoachIJ =====

export interface University {
  id: string;
  name: string;
  country: Country;
  city: string;
  course: string;
  tuition: number | null;
  scholarship: string | null;
  description: string;
  imageUrl: string;
  website: string;
  language: string;
  degreeLevel: DegreeLevel;
  duration: string;
  ranking?: number;
}

export interface Scholarship {
  id: string;
  name: string;
  country: Country;
  eligibility: ScholarshipEligibility;
  deadline: string;
  amount: number | null;
  description: string;
  applicationUrl: string;
  provider: string;
  degreeLevel: DegreeLevel[];
  fieldsOfStudy: string[];
}

export interface ScholarshipEligibility {
  minMarks?: number;
  maxAge?: number;
  streams?: string[];
  categories?: string[];
  nationality?: string[];
  additionalCriteria?: string[];
}

export interface SuccessStory {
  id: string;
  name: string;
  title: string;
  description: string;
  videoUrl: string | null;
  imageUrl: string;
  country: Country;
  degree: string;
  degreeLevel: DegreeLevel;
  university: string;
  year: number;
  quote: string;
  beforeJourney: string;
  afterJourney: string;
  featured: boolean;
}

export interface CareerPath {
  id: string;
  stream: Stream;
  interests: string[];
  suggestedCareers: CareerSuggestion[];
}

export interface CareerSuggestion {
  title: string;
  description: string;
  salaryRange: string;
  growthPotential: "High" | "Medium" | "Low";
  requiredSkills: string[];
  educationPath: string;
}

export interface CoachCourse {
  id: string;
  title: string;
  description: string;
  price: number;
  originalPrice?: number;
  curriculum: CourseModule[];
  duration: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  certification: string;
  enrollmentCount: number;
  rating: number;
  imageUrl: string;
  features: string[];
}

export interface CourseModule {
  title: string;
  topics: string[];
  duration: string;
}

export interface Enrollment {
  id: string;
  userId: string;
  courseId: string;
  status: "PENDING" | "ACTIVE" | "COMPLETED";
  createdAt: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  serviceType: ServiceType;
  message: string;
}

export interface ScholarshipCheckInput {
  stream: Stream;
  marks: number;
  board: string;
  category: string;
  nationality: string;
  degreeLevel: DegreeLevel;
  preferredCountry: Country;
  fieldOfStudy: string;
  age: number;
}

export interface ScholarshipMatch {
  scholarship: Scholarship;
  confidencePercentage: number;
  eligibilityStatus: "Eligible" | "Partially Eligible" | "Not Eligible";
  matchedCriteria: string[];
  unmatchedCriteria: string[];
}

export interface StreamRecommendation {
  stream: Stream;
  confidence: number;
  suggestedCourses: string[];
  careers: string[];
  reasoning: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export interface StatItem {
  value: number;
  suffix: string;
  label: string;
  icon: string;
}

// Enums
export type Country = "Germany" | "Austria" | "Luxembourg";
export type DegreeLevel = "Bachelor" | "Master" | "PhD" | "Diploma" | "Ausbildung";
export type Stream = "Science" | "Commerce" | "Arts" | "Engineering" | "Medical";
export type ServiceType =
  | "Germany Migration"
  | "Career Guidance"
  | "Coach Certification"
  | "Scholarship Help"
  | "MBBS Abroad"
  | "General Inquiry";

export type Role = "STUDENT" | "PROFESSIONAL" | "COACH" | "ADMIN";
