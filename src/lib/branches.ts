export const SCHOOL_NAME = "Maa Saraswati Gyan Mandir";
export const SCHOOL_TAGLINE = "Empowering Minds · Shaping Futures · Building Leaders";
export const SCHOOL_ADDRESS = "Khaniyadhana & Redi Chauraha, Shivpuri (MP)";

export const BRANCHES = [
  {
    id: "khaniyadhana",
    name: "Branch 1: Khaniyadhana",
    shortName: "Khaniyadhana",
    address: "Khaniyadhana, Shivpuri (MP)",
  },
  {
    id: "redi-chauraha",
    name: "Branch 2: Redi Chauraha",
    shortName: "Redi Chauraha",
    address: "Redi Chauraha, Shivpuri (MP)",
  },
] as const;

export type BranchId = (typeof BRANCHES)[number]["id"];

export function getBranchById(id?: string | null) {
  return BRANCHES.find((b) => b.id === id) ?? null;
}
