// Mock data layer for the /about page, same idea as api.ts: async and slightly
// delayed so loading skeletons are real. Swap the bodies for fetch() calls later.
import {
  committee,
  donors,
  positions,
  staff,
  type CommitteeGroup,
  type CommitteeMember,
  type Donor,
  type DonorCategory,
  type StaffMember,
  type StaffSection,
} from "@/data/people";

const delay = (ms = 350) => new Promise((r) => setTimeout(r, ms));
const match = (q: string | undefined, text: string) => {
  const needle = q?.trim().toLowerCase();
  return !needle || text.toLowerCase().includes(needle);
};

export async function getCommittee(filter: { q?: string; group?: CommitteeGroup }): Promise<CommitteeMember[]> {
  await delay();
  return committee
    .filter((m) => !filter.group || positions[m.position].group === filter.group)
    .filter((m) => match(filter.q, `${m.name.en} ${m.name.bn} ${m.profession.en} ${m.profession.bn}`));
}

export async function getDonors(filter: { q?: string; category?: DonorCategory }): Promise<Donor[]> {
  await delay();
  return donors
    .filter((d) => !filter.category || d.category === filter.category)
    .filter((d) => match(filter.q, `${d.name.en} ${d.name.bn} ${d.what.en} ${d.what.bn}`));
}

export async function getStaff(filter: { q?: string; section?: StaffSection }): Promise<StaffMember[]> {
  await delay();
  return staff
    .filter((s) => !filter.section || s.section === filter.section)
    .filter((s) => match(filter.q, `${s.name.en} ${s.name.bn} ${s.designation.en} ${s.designation.bn}`));
}
