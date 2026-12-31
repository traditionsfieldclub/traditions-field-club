"use client";

import { useEffect, useRef, useState } from "react";
import Header from "@/components/Header";
import AnnouncementBar from "@/components/AnnouncementBar";
import Footer from "@/components/Footer";
import VideoHero from "@/components/VideoHero";
import Link from "next/link";
import Image from "next/image";
import FadeImage from "@/components/FadeImage";
import Picture from "@/components/Picture";

export default function Home() {
  const [visibleSections, setVisibleSections] = useState<Set<string>>(new Set());
  const sectionRefs = useRef<{ [key: string]: HTMLElement | null }>({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections((prev) => new Set([...prev, entry.target.id]));
          }
        });
      },
      { threshold: 0.15 }
    );

    Object.values(sectionRefs.current).forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  const isVisible = (id: string) => visibleSections.has(id);

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden">
      <AnnouncementBar />
      <Header />

      <main id="main" className="flex-grow">
        {/* Hero Section with Video */}
        <VideoHero />

        {/* Trail Rides Teaser */}
        <section
          id="trail-rides"
          ref={(el) => { sectionRefs.current["trail-rides"] = el; }}
          className="py-16 md:py-24 bg-white overflow-hidden"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              {/* Horse Image */}
              <div
                className={`relative aspect-[5/4] transition-all duration-500 ease-out ${
                  isVisible("trail-rides")
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-3"
                }`}
              >
                <div className="absolute inset-0 rounded-lg overflow-hidden">
                  <FadeImage
                    src="/images/trail_rides_sunset_pov.webp"
                    alt="View from the saddle over a palomino's ears and mane, following a rider in a Traditions jacket down a sandy lane toward the sunset"
                    fill
                    className="object-cover object-bottom"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
              </div>

              {/* Content */}
              <div
                className={`transition-all duration-500 ease-out delay-100 ${
                  isVisible("trail-rides")
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-3"
                }`}
              >
                <div className="flex items-center gap-4 mb-4">
                  <span className="h-[1px] w-8 md:w-12 bg-[#a75235]"></span>
                  <span className="text-[#a75235] text-sm tracking-[0.3em] uppercase">The Dream</span>
                </div>
                <h2
                  className="text-3xl md:text-4xl lg:text-5xl text-[#162838] mb-6"
                  style={{ fontFamily: "var(--font-heading), serif" }}
                >
                  Trail Rides at Traditions
                </h2>
                <p className="text-lg text-[#333333] leading-relaxed mb-8">
                  Ride our 410 acres through quiet woods and trails by the Little Salkehatchie River.
                </p>
                <Link
                  href="/trail-rides"
                  className="inline-block bg-[#a75235] text-[#f5f2ec] px-8 py-3 font-semibold tracking-wide hover:bg-[#162838] transition-colors rounded-lg"
                  style={{ fontFamily: "var(--font-heading), serif" }}
                >
                  Learn More
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Riverside Feature */}
        <section id="riverside" className="py-16 md:py-24 bg-[#f5f2ec] overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10 md:mb-14">
              <div className="flex items-center justify-center gap-4 mb-4">
                <span className="h-[1px] w-12 md:w-20 bg-[#162838]/20"></span>
                <span className="text-[#a75235] text-sm tracking-[0.3em] uppercase">The Land as Our Canvas</span>
                <span className="h-[1px] w-12 md:w-20 bg-[#162838]/20"></span>
              </div>
              <h2
                className="text-3xl md:text-4xl lg:text-5xl text-[#162838] mb-4"
                style={{ fontFamily: "var(--font-heading), serif" }}
              >
                Shoot Along the River
              </h2>
              <p className="text-lg text-[#333333] max-w-2xl mx-auto">
                We designed this course with the land as our canvas. The Riverside course winds through the headwaters and leads to picturesque presentations along the Little Salkehatchie River, with river views. Out on the bridge, there&apos;s a clay thrower waiting
                for you. Come see it for yourself.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
              <div className="relative h-[280px] md:h-[400px] rounded-lg overflow-hidden">
                <Picture
                  name="riverside-river"
                  alt="The river on the Riverside Course, lined with tall hardwoods"
                  imgClassName="absolute inset-0 w-full h-full object-cover"
                />
              </div>
              <div className="relative h-[280px] md:h-[400px] rounded-lg overflow-hidden">
                <Picture
                  name="riverside-bridge"
                  alt="The bridge over the river on the Riverside Course"
                  imgClassName="absolute inset-0 w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="text-center mt-10">
              <Link
                href="/member-for-a-day"
                className="inline-block bg-[#4d5c47] text-[#f5f2ec] px-8 py-3 font-semibold tracking-wide hover:bg-[#162838] transition-colors rounded-lg"
                style={{ fontFamily: "var(--font-heading), serif" }}
              >
                Member for a Day
              </Link>
            </div>
          </div>
        </section>

        {/* Sunset Band */}
        <section className="relative h-[260px] md:h-[420px] bg-[#162838]" role="img" aria-label="Sunset over the pines at Traditions Field Club">
          <Picture name="sunset-band" alt="" imgClassName="absolute inset-0 w-full h-full object-cover object-center" />
        </section>

        {/* What the Club Is Section */}
        <section
          id="intro"
          ref={(el) => { sectionRefs.current["intro"] = el; }}
          className="pt-12 pb-20 md:py-28 bg-white overflow-hidden"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              {/* Content */}
              <div
                className={`transition-all duration-500 ease-out ${
                  isVisible("intro")
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-3"
                }`}
              >
                <div className="flex items-center gap-4 mb-4">
                  <span className="h-[1px] w-8 md:w-12 bg-[#a75235]"></span>
                  <span className="text-[#a75235] text-sm tracking-[0.3em] uppercase">
                    Welcome
                  </span>
                </div>
                <h2
                  className="text-3xl md:text-4xl lg:text-5xl text-[#162838] mb-6"
                  style={{ fontFamily: "var(--font-heading), serif" }}
                >
                  A Premier Sporting Club in the Heart of the Lowcountry
                </h2>
                <p className="text-[#333333] leading-relaxed mb-6">
                  Traditions Field Club is more than a place to shoot. It&apos;s a destination.
                  Nestled in the quiet rural beauty of South Carolina, we offer world-class
                  sporting clays and 5-stand in an environment that honors the
                  heritage of Southern outdoor traditions.
                </p>
                <p className="text-[#333333] leading-relaxed mb-6">
                  Veteran-owned, family-friendly, and community-driven, we&apos;re building
                  a place where memories are made and traditions are passed down through generations.
                </p>
                <p className="text-[#333333] leading-relaxed mb-8">
                  Rooted in a deep respect for the land, we&apos;re committed to conservation,
                  preservation, and responsible stewardship of our 410 acres, ensuring the natural
                  beauty of the Lowcountry thrives for generations to come.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link
                    href="/first-time"
                    className="inline-block bg-[#4d5c47] text-[#f5f2ec] px-8 py-3 font-semibold tracking-wide hover:bg-[#162838] transition-colors rounded-lg text-center"
                    style={{ fontFamily: "var(--font-heading), serif" }}
                  >
                    First Time Here?
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-block bg-transparent border-2 border-[#162838] text-[#162838] px-8 py-3 font-semibold tracking-wide hover:bg-[#162838] hover:text-[#f5f2ec] transition-colors rounded-lg text-center"
                    style={{ fontFamily: "var(--font-heading), serif" }}
                  >
                    Get in Touch
                  </Link>
                </div>
              </div>

              {/* Intro Video */}
              <div
                className={`relative h-[400px] md:h-[500px] transition-all duration-500 ease-out delay-300 ${
                  isVisible("intro")
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-3"
                }`}
              >
                <div className="absolute inset-0 rounded-lg overflow-hidden">
                  <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="none"
                    poster="/media/first-course-poster.jpg"
                    className="w-full h-full object-cover object-center"
                    aria-label="Drone footage of the shooting stands and the river at Traditions Field Club"
                    ref={(el) => { if (el) el.playbackRate = 0.8; }}
                  >
                    <source src="/media/first-course.webm" type="video/webm" />
                    <source src="/media/first-course.mp4" type="video/mp4" />
                  </video>
                  {/* Subtle overlay */}
                  <div className="absolute inset-0 bg-[#162838]/30"></div>
                  {/* Overlay text */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <p
                      className="text-[#f5f2ec] text-lg md:text-2xl tracking-[0.25em] uppercase font-normal text-center px-4"
                      style={{ fontFamily: "var(--font-heading), serif", textShadow: "0 2px 8px rgba(0,0,0,0.4)" }}
                    >
                      Welcome to Your First Course
                    </p>
                  </div>
                </div>
                {/* Decorative accent */}
                <div className="hidden sm:block absolute -bottom-4 -right-4 w-32 h-32 bg-[#a75235]/10 rounded-lg -z-10"></div>
                <div className="hidden sm:block absolute -top-4 -left-4 w-24 h-24 bg-[#4d5c47]/10 rounded-lg -z-10"></div>
              </div>
            </div>
          </div>
        </section>

        {/* Shooting Sports Overview */}
        <section
          id="activities"
          ref={(el) => { sectionRefs.current["activities"] = el; }}
          className="py-20 md:py-28 bg-[#f5f2ec]"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Section Header */}
            <div
              className={`text-center mb-16 transition-all duration-500 ease-out ${
                isVisible("activities")
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-3"
              }`}
            >
              <div className="flex items-center justify-center gap-4 mb-4">
                <span className="h-[1px] w-12 md:w-20 bg-[#162838]/20"></span>
                <span className="text-[#a75235] text-sm tracking-[0.3em] uppercase">
                  What We Offer
                </span>
                <span className="h-[1px] w-12 md:w-20 bg-[#162838]/20"></span>
              </div>
              <h2
                className="text-3xl md:text-4xl lg:text-5xl text-[#162838] mb-4"
                style={{ fontFamily: "var(--font-heading), serif" }}
              >
                Shooting Sports
              </h2>
              <div className="flex justify-center mb-6">
                <span className="h-[1px] w-16 bg-[#a75235]"></span>
              </div>
              <p className="text-lg text-[#333333] max-w-2xl mx-auto">
                Experience premier shooting sports in a setting that connects you with
                the land and traditions of the South.
              </p>
            </div>

            {/* Activities Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
              {/* Sporting Clays */}
              <div
                className={`group bg-white rounded-lg shadow-sm border border-[#e8e4dc] overflow-hidden transition-all duration-500 ease-out hover:shadow-lg ${
                  isVisible("activities")
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-3"
                }`}
                style={{ transitionDelay: "200ms" }}
              >
                <div className="relative h-[200px] overflow-hidden">
                  <FadeImage
                    src="/media/clays-river-deck.webp"
                    alt="A shooter on a deck stand along the river at Traditions Field Club"
                    fill
                    quality={50}
                    className="object-cover object-[center_calc(50%-10px)] scale-105 group-hover:scale-110 transition-transform duration-300"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-[#162838]/0 group-hover:bg-[#162838]/10 transition-colors duration-300"></div>
                </div>
                <div className="p-6">
                  <h3
                    className="text-2xl text-[#162838] mb-3"
                    style={{ fontFamily: "var(--font-heading), serif" }}
                  >
                    Sporting Clays
                  </h3>
                  <p className="text-[#333333] text-sm leading-relaxed mb-4">
                    Often called &quot;golf with a shotgun,&quot; our two courses wind through
                    Lowcountry pines, magnolias and live oaks to the headwaters of the Little Salkehatchie River.
                  </p>
                  <Link
                    href="/activities#sporting-clays"
                    className="inline-flex items-center text-[#a75235] font-semibold text-sm hover:text-[#162838] transition-colors group-hover:translate-x-1 duration-300"
                  >
                    Learn More
                    <svg className="w-4 h-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>
                </div>
              </div>

              {/* 5-Stand */}
              <div
                className={`group bg-white rounded-lg shadow-sm border border-[#e8e4dc] overflow-hidden transition-all duration-500 ease-out hover:shadow-lg ${
                  isVisible("activities")
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-3"
                }`}
                style={{ transitionDelay: "400ms" }}
              >
                <div className="relative h-[200px] overflow-hidden">
                  <FadeImage
                    src="/images/five_stand_sunset.webp"
                    alt="Two covered 5-stand shooting stations silhouetted against a Lowcountry sunset, with a tall pine and treeline behind"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="p-6">
                  <h3
                    className="text-2xl text-[#162838] mb-3"
                    style={{ fontFamily: "var(--font-heading), serif" }}
                  >
                    5-Stand
                  </h3>
                  <p className="text-[#333333] text-sm leading-relaxed mb-4">
                    Fourteen machines where most 5-stands run six to eight, so the combinations are endless.
                    Shaded stations, great for warming up, groups, and sharpening skills.
                  </p>
                  <Link
                    href="/activities#5-stand"
                    className="inline-flex items-center text-[#a75235] font-semibold text-sm hover:text-[#162838] transition-colors group-hover:translate-x-1 duration-300"
                  >
                    Learn More
                    <svg className="w-4 h-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>
                </div>
              </div>

            </div>

            {/* View All Link */}
            <div className="text-center mt-12">
              <Link
                href="/activities"
                className="inline-block bg-[#a75235] text-[#f5f2ec] px-8 py-3 font-semibold tracking-wide hover:bg-[#162838] transition-colors rounded-lg"
                style={{ fontFamily: "var(--font-heading), serif" }}
              >
                View All Activities
              </Link>
            </div>
          </div>
        </section>

        {/* Full-Width Image Break */}
        <section className="relative h-[300px] md:h-[400px]" role="img" aria-label="Spanish moss hanging from trees in the forest at Traditions Field Club">
          <div className="absolute inset-0 bg-[#162838]">
            <Image
              src="/images/spanish_moss_forest.webp"
              alt=""
              fill
              unoptimized
              className="object-cover object-center"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-[#162838]/60"></div>
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center px-4">
              <p
                className="text-[#f5f2ec]/70 text-lg min-[375px]:text-xl md:text-2xl tracking-wide uppercase"
                style={{ fontFamily: "var(--font-heading), serif" }}
              >
                New Traditions
                <br />
                Begin Here
              </p>
            </div>
          </div>
        </section>

        {/* Membership Preview */}
        <section
          id="membership"
          ref={(el) => { sectionRefs.current["membership"] = el; }}
          className="py-20 md:py-28 bg-white overflow-hidden"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              {/* Membership Image */}
              <div
                className={`relative h-[400px] order-2 lg:order-1 transition-all duration-500 ease-out ${
                  isVisible("membership")
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-3"
                }`}
              >
                <div className="absolute inset-0 rounded-lg overflow-hidden">
                  <FadeImage
                    src="/images/pond_selfie_2.webp"
                    alt="Members enjoying the property at Traditions Field Club"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
              </div>

              {/* Content */}
              <div
                className={`order-1 lg:order-2 transition-all duration-500 ease-out delay-100 ${
                  isVisible("membership")
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-3"
                }`}
              >
                <div className="flex items-center gap-4 mb-4">
                  <span className="h-[1px] w-8 md:w-12 bg-[#a75235]"></span>
                  <span className="text-[#a75235] text-sm tracking-[0.3em] uppercase">
                    Join Us
                  </span>
                </div>
                <h2
                  className="text-3xl md:text-4xl lg:text-5xl text-[#162838] mb-6"
                  style={{ fontFamily: "var(--font-heading), serif" }}
                >
                  Membership
                </h2>
                <p className="text-lg text-[#333333] leading-relaxed mb-6">
                  Become part of something special. Membership at Traditions Field Club
                  offers exclusive access, member-only events, and the opportunity to
                  be part of a community that shares your passion.
                </p>

                {/* Membership Highlights */}
                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div className="bg-[#f5f2ec] p-4 rounded-lg">
                    <p className="text-[#162838] font-semibold mb-1">7-Day Access</p>
                    <p className="text-sm text-[#333333]">Sun up to sun down</p>
                  </div>
                  <div className="bg-[#f5f2ec] p-4 rounded-lg">
                    <p className="text-[#162838] font-semibold mb-1">Family Friendly</p>
                    <p className="text-sm text-[#333333]">All ages welcome</p>
                  </div>
                  <div className="bg-[#f5f2ec] p-4 rounded-lg col-span-2">
                    <p className="text-[#162838] font-semibold mb-1">Events</p>
                    <p className="text-sm text-[#333333]">Member-only access</p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Link
                    href="/membership"
                    className="inline-block bg-[#a75235] text-[#f5f2ec] px-8 py-3 font-semibold tracking-wide hover:bg-[#162838] transition-colors rounded-lg text-center"
                    style={{ fontFamily: "var(--font-heading), serif" }}
                  >
                    View Membership Options
                  </Link>
                  <Link
                    href="/join"
                    className="inline-block bg-transparent border-2 border-[#a75235] text-[#a75235] px-8 py-3 font-semibold tracking-wide hover:bg-[#a75235] hover:text-[#f5f2ec] transition-colors rounded-lg text-center"
                    style={{ fontFamily: "var(--font-heading), serif" }}
                  >
                    Become A Member
                  </Link>
                  <Link
                    href="/member-for-a-day"
                    className="inline-block bg-transparent border-2 border-[#4d5c47] text-[#4d5c47] px-8 py-3 font-semibold tracking-wide hover:bg-[#4d5c47] hover:text-[#f5f2ec] transition-colors rounded-lg text-center"
                    style={{ fontFamily: "var(--font-heading), serif" }}
                  >
                    Member for a Day
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Families Band */}
        <section
          id="families"
          ref={(el) => { sectionRefs.current["families"] = el; }}
          className="py-16 md:py-24 bg-[#f5f2ec]"
        >
          <div
            className={`max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center transition-all duration-500 ease-out ${
              isVisible("families")
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-3"
            }`}
          >
            <div className="flex items-center justify-center gap-4 mb-4">
              <span className="h-[1px] w-12 md:w-20 bg-[#162838]/20"></span>
              <span className="text-[#a75235] text-sm tracking-[0.3em] uppercase">Families</span>
              <span className="h-[1px] w-12 md:w-20 bg-[#162838]/20"></span>
            </div>
            <h2
              className="text-3xl md:text-4xl text-[#162838]"
              style={{ fontFamily: "var(--font-heading), serif" }}
            >
              Where Families Grow Together
            </h2>
            <div className="flex justify-center mt-4 mb-6">
              <span className="h-[1px] w-16 bg-[#a75235]"></span>
            </div>
            <p className="text-[#333333] text-lg leading-relaxed">
              Not every child finds their sport on a field or a court. We&apos;ve watched ours find
              it here, and watched our families grow closer for it.
            </p>
            <Link
              href="/families"
              className="inline-block mt-6 text-[#a75235] font-semibold tracking-wide hover:text-[#162838] transition-colors"
            >
              Read our story &rarr;
            </Link>
          </div>
        </section>

        {/* Roadmap Preview */}
        <section
          id="roadmap"
          ref={(el) => { sectionRefs.current["roadmap"] = el; }}
          className="py-20 md:py-28 bg-[#162838]"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Section Header */}
            <div
              className={`text-center mb-16 transition-all duration-500 ease-out ${
                isVisible("roadmap")
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-3"
              }`}
            >
              <div className="flex items-center justify-center gap-4 mb-4">
                <span className="h-[1px] w-12 md:w-20 bg-[#f5f2ec]/20"></span>
                <span className="text-[#a75235] text-sm tracking-[0.3em] uppercase">
                  The Journey
                </span>
                <span className="h-[1px] w-12 md:w-20 bg-[#f5f2ec]/20"></span>
              </div>
              <h2
                className="text-3xl md:text-4xl lg:text-5xl text-[#f5f2ec] mb-4"
                style={{ fontFamily: "var(--font-heading), serif" }}
              >
                Our Roadmap
              </h2>
              <div className="flex justify-center mb-6">
                <span className="h-[1px] w-16 bg-[#a75235]"></span>
              </div>
              <p className="text-lg text-[#f5f2ec]/80 max-w-2xl mx-auto">
                We&apos;re building something special, one phase at a time.
              </p>
            </div>

            {/* Roadmap Timeline */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                { phase: "Phase 1", title: "Foundation", status: "Complete", desc: "2 sporting clays courses" },
                { phase: "Phase 2", title: "Pavilion", status: "In Progress", desc: "Restrooms with showers, kitchen, shop\nFamily hangout space" },
                { phase: "Phase 3", title: "Your Wild Side", status: "Now Open", desc: "Deer stands, food plots, duck blinds\nQuail grounds and guided bird hunts" },
                { phase: "Phase 4", title: "Equestrian & Farm", status: "Future", desc: "Equestrian facilities, trail rides, private instruction\nFarm build-out\nDog park and member dog training" },
              ].map((item, index) => (
                <div
                  key={item.phase}
                  className={`text-center transition-all duration-500 ease-out ${
                    isVisible("roadmap")
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-3"
                  }`}
                  style={{ transitionDelay: `${(index + 1) * 150}ms` }}
                >
                  <div className={`w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4 ${
                    item.status === "Complete" || item.status === "Now Open" ? "bg-[#a75235]" : item.status === "In Progress" ? "bg-[#4d5c47]" : "bg-[#f5f2ec]/10"
                  }`}>
                    {item.status === "Complete" || item.status === "Now Open" ? (
                      <svg className="w-6 h-6 text-[#f5f2ec]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    ) : (
                      <span className="text-[#f5f2ec] font-bold">{index + 1}</span>
                    )}
                  </div>
                  <span className={`text-xs uppercase tracking-wider ${
                    item.status === "Complete" || item.status === "Now Open" ? "text-[#a75235]" : item.status === "In Progress" ? "text-[#4d5c47]" : "text-[#f5f2ec]/50"
                  }`}>
                    {item.status}
                  </span>
                  <h3
                    className="text-xl text-[#f5f2ec] mt-2 mb-2"
                    style={{ fontFamily: "var(--font-heading), serif" }}
                  >
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#f5f2ec]/60 whitespace-pre-line">{item.desc}</p>
                </div>
              ))}
            </div>

            {/* View Full Roadmap */}
            <div className="text-center mt-12">
              <Link
                href="/roadmap"
                className="inline-block bg-[#a75235] text-[#f5f2ec] px-8 py-3 font-semibold tracking-wide hover:bg-[#4d5c47] transition-colors rounded-lg"
                style={{ fontFamily: "var(--font-heading), serif" }}
              >
                View Full Roadmap
              </Link>
            </div>
          </div>
        </section>

        {/* Founders Teaser */}
        <section
          id="founders-teaser"
          ref={(el) => { sectionRefs.current["founders-teaser"] = el; }}
          className="py-20 md:py-28 bg-[#f5f2ec] overflow-hidden"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              {/* Photo */}
              <div
                className={`relative h-[350px] md:h-[400px] order-2 lg:order-1 transition-all duration-500 ease-out ${
                  isVisible("founders-teaser")
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-3"
                }`}
              >
                <div className="absolute inset-0 rounded-lg overflow-hidden">
                  <FadeImage
                    src="/images/owners_selfie_property.webp"
                    alt="Brian Seifrit and Jim Nicholson, co-owners of Traditions Field Club"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                {/* Decorative accent */}
                <div className="hidden sm:block absolute -bottom-4 -right-4 w-32 h-32 bg-[#a75235]/10 rounded-lg -z-10"></div>
                <div className="hidden sm:block absolute -top-4 -left-4 w-24 h-24 bg-[#4d5c47]/10 rounded-lg -z-10"></div>
              </div>

              {/* Content */}
              <div
                className={`order-1 lg:order-2 transition-all duration-500 ease-out delay-100 ${
                  isVisible("founders-teaser")
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-3"
                }`}
              >
                <div className="flex items-center gap-4 mb-4">
                  <span className="h-[1px] w-8 md:w-12 bg-[#a75235]"></span>
                  <span className="text-[#a75235] text-sm tracking-[0.3em] uppercase">
                    Our Founders
                  </span>
                </div>
                <h2
                  className="text-3xl md:text-4xl lg:text-5xl text-[#162838] mb-6"
                  style={{ fontFamily: "var(--font-heading), serif" }}
                >
                  Meet Brian &amp; Jim
                </h2>
                <p className="text-lg text-[#333333] leading-relaxed mb-8">
                  Founded by Brian Seifrit and Jim Nicholson, guided by Christian faith and a
                  commitment to family, Traditions Field Club is built to bring people together
                  over a shared love of the outdoors.
                </p>
                <Link
                  href="/about"
                  className="inline-block bg-[#4d5c47] text-[#f5f2ec] px-8 py-3 font-semibold tracking-wide hover:bg-[#162838] transition-colors rounded-lg text-center"
                  style={{ fontFamily: "var(--font-heading), serif" }}
                >
                  Learn Their Story
                </Link>
              </div>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
