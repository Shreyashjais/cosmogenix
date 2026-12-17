import SectionHeader from "@/components/general/sectionHeader";
import InstaVideoCard from "@/components/stories/instaVideoCard";
import YoutubeVideoCard from "@/components/stories/youtubeVideoCard";
import { instaVideos, ytVideos } from "@/utils/constant";
import { FRONTEND_URL } from "@/utils/endpoints";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  metadataBase: new URL(FRONTEND_URL),

  title:
    "Stories, Reels & Expert Insights | Cosmogenix",

  description:
    "Explore Cosmogenix Stories featuring skincare transformations, treatment journeys, expert advice, Instagram reels, and YouTube highlights by Dr. Karan Nagar.",

  keywords: [
    "Cosmogenix stories",
    "Dr. Karan Nagar",
    "skincare reels",
    "hair treatment videos",
    "skin transformation stories",
    "Instagram skincare reels",
    "YouTube skincare videos",
    "aesthetic treatment videos",
    "Cosmogenix Instagram",
    "Cosmogenix YouTube",
    "skin clinic videos",
    "hair clinic stories",
    "luxury skincare content",
  ],

  alternates: {
    canonical: `${FRONTEND_URL}/stories`,
  },

  openGraph: {
    title:
      "Stories, Reels & Expert Insights | Cosmogenix",

    description:
      "Discover expert insights, treatment journeys, skincare reels, and real patient stories from Cosmogenix.",

    url: `${FRONTEND_URL}/stories`,

    siteName: "Cosmogenix",

    type: "website",

    locale: "en_US",

    images: [
      {
        url: `${FRONTEND_URL}/assets/banner.png`,
        width: 1200,
        height: 630,
        alt: "Cosmogenix Stories",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "Stories, Reels & Expert Insights | Cosmogenix",

    description:
      "Watch skincare reels, expert videos, and transformation stories from Cosmogenix by Dr. Karan Nagar.",

    images: [`${FRONTEND_URL}/assets/banner.png`],
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function Page() {
  return (
    <main className="">
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-3xl">
          <p className="font-header uppercase tracking-[0.3em] text-brand font-semibold">
            Cosmogenix Stories
          </p>
          <h1 className="font-serif text-5xl lg:text-7xl text-[#2d2d2d] mt-4 leading-tight">
            Real Stories
          </h1>
          <p className="mt-8 text-[#6e7688] leading-8 max-w-2xl">
            From treatment journeys to expert insights, discover the stories,
            transformations, and moments that define the Cosmogenix experience.
          </p>
        </div>
      </section>
      <section className="container mx-auto px-4 pb-24">
        <div className="flex flex-col gap-6 md:flex-row  md:justify-between items-center ">
          <SectionHeader title="Instagram Reels" />
          <Link
            href="https://www.instagram.com/dr.karannagar/?hl=en"
            target="_blank"
            className="inline-flex items-center justify-center rounded-xl border-2 font-semibold
            border-brand px-6 py-3 text-brand transition hover:bg-brand hover:text-white"
          >
            View All on Instagram
          </Link>
        </div>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {instaVideos.map((reel) => (
            <InstaVideoCard
              key={reel._id}
              title={reel.title}
              description={reel.description}
              thumbnail={reel.thumbnail}
              videoUrl={reel.videoUrl}
            />
          ))}
        </div>
      </section>
      <div className="container mx-auto px-4"></div>
      <section className="container mx-auto px-4 py-24">
        <div className="flex flex-col gap-6 md:flex-row items-center md:justify-between">
          <SectionHeader title="Youtube Highlights" />
          <Link
            href="https://www.youtube.com/@CosmogenixAethetic"
            target="_blank"
            className="inline-flex items-center justify-center rounded-xl border-2 font-semibold
            border-brand px-6 py-3 text-brand transition hover:bg-brand hover:text-white"
          >
            Visit Youtube Channel
          </Link>
        </div>
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ytVideos.map((video) => (
            <YoutubeVideoCard
              key={video._id}
              title={video.title}
              description={video.description}
              thumbnail={video.thumbnail}
              videoUrl={video.videoUrl}
              duration={video.duration}
            />
          ))}
        </div>
      </section>
      <section className="container mx-auto px-4 pb-24">
        <div className="rounded-4xl border border-[#e7ddd4] bg-white/60 p-10 lg:p-16 text-center">
          <h2 className="font-serif text-4xl text-[#2d2d2d]">
            Stay Connected With Cosmogenix
          </h2>
          <p className="mt-4 text-[#6e7688] max-w-2xl mx-auto">
            Follow us for the latest treatments, expert advice, behind the
            scenes moments, and real transformation stories.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="https://www.instagram.com/dr.karannagar/?hl=en"
              target="_blank"
              className="rounded-xl bg-brand px-8 py-3 font-semibold text-white transition hover:opacity-90"
            >
              Follow Instagram
            </Link>
            <Link
              href="https://www.youtube.com/@CosmogenixAethetic"
              target="_blank"
              className="rounded-xl border-2 border-brand font-semibold px-8 py-3 text-brand transition hover:bg-brand hover:text-white"
            >
              Subscribe Youtube
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
