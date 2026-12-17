import Image from "next/image";

interface BannerProps {
  imageSrc: string;
  titleTop: string;
  titleBottom: string;
  highlightText?: string;
}

function Banner({
  imageSrc,
  titleTop,
  titleBottom,
  highlightText,
}: BannerProps) {
  return (
    <section className="w-full">
      <div className="max-w-8xl mx-auto ">
        <div className="relative w-full min-h-[40vh] sm:min-h-[50vh] lg:min-h-[80vh] overflow-hidden">
          <Image
            src={imageSrc}
            alt={titleTop}
            fill
            priority
            sizes="100vw"
            className="object-cover "
          />
          <div className="absolute inset-0" />
          <div className="absolute inset-0 flex items-center">
            <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
              <h1
                className="text-white
                            text-2xl md:text-4xl lg:text-6xl 
                            font-semibold leading-tight max-w-[90%] sm:max-w-xl lg:max-w-3xl font-header"
              >
                {titleTop} <br />
                {titleBottom}{" "}
                <span className="lg:text-8xl text-4xl font-script uppercase">
                  {highlightText}
                </span>
              </h1>
            </div>
          </div>
          <div className="absolute inset-0  flex flex-col justify-between text-white p-12"></div>
        </div>
      </div>
    </section>
  );
}

export default Banner;
