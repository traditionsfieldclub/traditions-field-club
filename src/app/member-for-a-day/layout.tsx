import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Member for a Day: Book Your Day",
  description:
    "Try Traditions Field Club from $100 per shooter. Experienced ($100): a hosted round and 50 targets, no instruction. Guided ($175): a hosted round with full safety and shooting instruction plus 50 targets. Eye and ear protection are complimentary; loaner shotguns and shells are available on site. Book your date online.",
  alternates: { canonical: "https://traditionsfieldclub.com/member-for-a-day" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
