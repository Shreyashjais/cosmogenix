interface Props {
    overview: string;
    idealFor: string[];
  }
  
  function ServiceOverview({
    overview,
    idealFor,
  }: Props) {
    return (
      <section>
  
        <h2 className="text-2xl font-serif mb-4 text-[#2d2d2d] tracking-tight">
          Overview
        </h2>
  
        <p className=" text-[#6B6B6B] leading-relaxed max-w-4xl">
          {overview}
        </p>
  
        <div className="flex flex-wrap gap-3 mt-8">
          {idealFor.map((item) => (
            <span
              key={item}
              className="px-4 py-2 text-brand bg-[#f2dadf] rounded-full text-sm"
            >
              {item}
            </span>
          ))}
        </div>
  
      </section>
    );
  }
  
  export default ServiceOverview;