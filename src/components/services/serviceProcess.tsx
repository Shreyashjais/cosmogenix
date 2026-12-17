import { IServiceProcess } from "@/utils/interface";

interface Props {
  process: IServiceProcess[];
}

function ServiceProcess({
  process,
}: Props) {
  return (
    <section>
      <h2 className="text-2xl font-serif mb-10 text-[#2d2d2d] tracking-tight">
        Treatment Journey
      </h2>

      <div className="relative">
        {process.map((item, index) => (
          <div
            key={item.title}
            className="relative flex gap-6 pb-10 last:pb-0"
          >
            <div className="relative flex flex-col items-center">
              <div
                className="
                  h-12 w-12
                  rounded-full
                  bg-[#f4e8e4]
                  text-brand
                  flex items-center justify-center
                  font-semibold
                  text-sm
                "
              >
                0{index + 1}
              </div>

              {index !== process.length - 1 && (
                <div
                  className="
                    absolute
                    top-12
                    w-px
                    h-full
                    bg-[#e8ddd8]
                  "
                />
              )}
            </div>
            <div className="pt-2">
              <h3 className="font-header text-lg uppercase tracking-wide text-[#2d2d2d]">
                {item.title}
              </h3>

              <p className="text-gray-500 leading-7 mt-2 max-w-3xl">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ServiceProcess;