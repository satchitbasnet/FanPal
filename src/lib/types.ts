export type CreatorCategory =
  | "Fashion"
  | "Lifestyle"
  | "Fitness"
  | "Beauty"
  | "Travel"
  | "Dance"
  | "Food";

export type TierId = "fan" | "insider" | "vip";

export interface MembershipTier {
  id: TierId;
  name: string;
  pricePaisa: number;
  description: string;
  perks: string[];
  highlighted?: boolean;
}

export interface ContentItem {
  id: string;
  title: string;
  kind: "photo" | "video" | "note";
  locked: boolean;
  teaser: string;
  publishedAt: string;
  requiredTier: TierId;
}

export interface Creator {
  id: string;
  slug: string;
  displayName: string;
  handle: string;
  city: string;
  category: CreatorCategory;
  tagline: string;
  bio: string;
  memberCount: number;
  accentFrom: string;
  accentTo: string;
  tiers: MembershipTier[];
  content: ContentItem[];
}

export interface DemoEarnings {
  monthLabel: string;
  grossPaisa: number;
  platformFeePaisa: number;
  netPaisa: number;
  activeMembers: number;
  newMembers: number;
  bookedCalls: number;
  note: string;
}

export interface Message {
  id: string;
  sender: "fan" | "creator";
  body: string;
  sentAt: string;
}

export interface Thread {
  id: string;
  creatorSlug: string;
  fanName: string;
  preview: string;
  updatedAt: string;
  unread: boolean;
  messages: Message[];
}

export interface BookingSlot {
  id: string;
  startsAt: string;
  durationMinutes: number;
  pricePaisa: number;
  status: "open" | "held" | "booked";
}
