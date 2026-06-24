export type Field =
  | "인문"
  | "사회"
  | "자연"
  | "공학"
  | "예체능"
  | "의약"
  | "교육";

export type MajorSummary = Readonly<{
  name: string;
  field: Field | string;
  summary: string;
  relatedJobCount?: number;
  univCount?: number;
}>;

export type MajorDetail = Readonly<{
  name: string;
  field: Field | string;
  curriculum: readonly string[];
  careers: readonly string[];
  aptitude?: string;
  certs: readonly string[];
  employmentRate?: number;
}>;

export type JobInfo = Readonly<{
  name: string;
  summary: string;
  mainTasks: readonly string[];
  wage?: string;
  outlook?: string;
  pathToBecome: readonly string[];
  relatedMajors: readonly string[];
}>;

export type UniversityStat = Readonly<{
  name: string;
  region?: string;
  type?: string; // 국공립 | 사립
  major?: string;
  competitionRate?: number;
  fillRate?: number;
  quota?: number;
  tuition?: number;
  scholarshipRate?: number;
  employmentRate?: number;
}>;

export type WishItem = Readonly<{ university: string; major: string }>;

export type StudentProfile = Readonly<{
  studentKey: string;
  interests: readonly string[];
  scoreBand?: string;
  wishlist: readonly WishItem[];
  memo?: string;
  updatedAt: string;
}>;
