export interface SchoolInfo {
  name: string;
  tagline: string;
  about: string;
  established: string;
  address: string;
  city: string;
  state: string;
}

export interface Leader {
  id: string;
  name: string;
  role: "chairman" | "principal" | "vice_principal" | "headmistress";
  title: string;
  bio: string;
  imageInitials: string;
  since: string;
}

export interface Program {
  id: string;
  name: string;
  gradeRange: string;
  ageRange: string;
  description: string;
  subjects: string[];
}

export interface Facility {
  id: string;
  name: string;
  description: string;
  icon: string;
}

export interface SchoolEvent {
  id: string;
  title: string;
  date: string;
  description: string;
  category: "academic" | "sports" | "cultural" | "annual";
}

export interface AdmissionsInfo {
  session: string;
  eligibility: string;
  process: string;
  documents: string[];
  contactPhone: string;
  contactEmail: string;
  deadline: string;
}

export interface ContactDetail {
  label: string;
  value: string;
  type: "phone" | "email" | "address" | "hours";
}
