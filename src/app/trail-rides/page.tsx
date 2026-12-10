import Link from "next/link";
import Header from "@/components/Header";
import AnnouncementBar from "@/components/AnnouncementBar";
import Footer from "@/components/Footer";
import FadeImage from "@/components/FadeImage";

const heading = { fontFamily: "var(--font-heading), serif" };

export default function TrailRides() {
  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden">
      <AnnouncementBar />
      <Header />

      <main id="main" className="flex-grow">
        {/* Hero */}
        <section className="relative py-20 md:py-28 lg:py-32">
          <div className="absolute inset-0 bg-[#162838]"></div>
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="block text-[#a75235] text-sm tracking-[0.3em] uppercase mb-4">The Dream</span>
            <h1
              className="text-4xl md:text-5xl lg:text-6xl font-semibold text-[#f5f2ec] mb-4 tracking-wide"
              style={heading}
            >
              Trail Rides at Traditions
            </h1>
            <p className="text-lg md:text-xl text-[#f5f2ec] max-w-2xl mx-auto opacity-90">
              Part of our 2027 equestrian build-out
            </p>
          </div>
        </section>

        {/* Trail Rides at Traditions */}
        <section id="trail-rides" className="py-16 md:py-24 bg-white overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Image */}
              <div className="relative h-[380px] sm:h-[460px] md:h-[560px] lg:h-[600px] rounded-lg overflow-hidden">
                <FadeImage
                  src="/images/phase4_equestrian_horse_logo.webp"
                  alt="A chestnut horse grazing between tall pine trees, with the Traditions Field Club logo"
                  fill
                  priority
                  className="object-cover object-[center_90%]"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>

              {/* Content */}
              <div>
                <div className="flex items-center gap-4 mb-4">
                  <span className="bg-[#162838] text-[#f5f2ec] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    Future
                  </span>
                </div>
                <p className="text-lg text-[#333333] leading-relaxed mb-6">
                  There is a quieter way to take in the Lowcountry. On horseback, our 410 acres in
                  Ruffin, South Carolina, open up through quiet woods and trails by the
                  Little Salkehatchie River, with the Traditions Equestrian Director as your host.
                </p>
                <p className="text-lg text-[#333333] leading-relaxed mb-8">
                  Trail rides are part of our 2027 equestrian build-out, and for now they are still
                  the dream.
                </p>
                <p
                  className="text-xl text-[#162838] mb-4"
                  style={heading}
                >
                  Interested in riding with us? Let us know.
                </p>
                <Link
                  href="/contact?topic=trail-rides"
                  className="inline-block bg-[#a75235] text-[#f5f2ec] px-8 py-3 font-semibold tracking-wide hover:bg-[#162838] transition-colors rounded-lg"
                  style={heading}
                >
                  Let Us Know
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
