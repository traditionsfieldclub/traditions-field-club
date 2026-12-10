import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Trail Rides at Traditions",
  description:
    "Trail rides through the quiet woods and trails by the Little Salkehatchie River on our 410-acre property in Ruffin, South Carolina. Part of the 2027 equestrian build-out at Traditions Field Club.",
  openGraph: {
    title: "Trail Rides at Traditions",
    description:
      "Trail rides through the quiet woods and trails by the Little Salkehatchie River on our 410-acre property in Ruffin, South Carolina. Part of the 2027 equestrian build-out at Traditions Field Club.",
    url: "https://traditionsfieldclub.com/trail-rides",
    images: [{ url: "https://traditionsfieldclub.com/og-image.jpg", width: 1200, height: 630 }],
  },
  alternates: {
    canonical: "https://traditionsfieldclub.com/trail-rides",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
