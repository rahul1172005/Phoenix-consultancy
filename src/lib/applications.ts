export interface CollegeApplication {
  refId: string;
  collegeId: string;
  collegeName: string;
  studentName: string;
  email: string;
  phone: string;
  course: string;
  score: string;
  intake: string;
  notes: string;
  submittedAt: string;
}

const STORAGE_KEY = 'phoenix_college_applications_v1';

export function getApplications(): CollegeApplication[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveApplication(
  app: Omit<CollegeApplication, 'refId' | 'submittedAt'>
): CollegeApplication {
  const existing = getApplications();
  const refId = `PHX-${new Date().getFullYear()}-${Math.floor(10000 + Math.random() * 89999)}`;
  const entry: CollegeApplication = {
    ...app,
    refId,
    submittedAt: new Date().toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }),
  };
  const updated = [entry, ...existing];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return entry;
}

export function hasApplied(collegeId: string): boolean {
  return getApplications().some((a) => a.collegeId === collegeId);
}
