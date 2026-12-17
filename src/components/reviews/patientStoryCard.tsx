import { PatientStory } from "@/utils/interface";
import { PiQuotesFill } from "react-icons/pi";

interface Props {
  story: PatientStory;
}

function PatientStoryCard({
  story,
}: Props) {
  const initials = story.name
    .split(" ")
    .map((item) => item[0])
    .join("")
    .slice(0, 2);

  return (
    <article
      className="
        relative
        overflow-hidden
        rounded-[32px]
        bg-white
        border
        border-[#E8DED6]
        p-8
        lg:p-10
      "
    >
      <PiQuotesFill
        className="
          absolute
          top-6
          right-6
          text-[#ead9d3]
        "
        size={90}
      />

      <div className="relative z-10">
    
        <span
          className="
            text-[11px]
            uppercase
            tracking-[0.25em]
            text-brand
          "
        >
          Patient Story
        </span>
        <div className="flex my-4 gap-4">
        <div
    className="
      h-14
      w-14
      shrink-0
      rounded-full
      bg-[#f4e8e4]
      flex
      items-center
      justify-center
      text-brand
      font-medium
      text-sm
      tracking-wider
    "
  >
    {initials}
  </div>
  <h3
          className="
            mt-3
            text-3xl
            font-serif
            text-[#2d2d2d]
          "
        >
          {story.name}
        </h3>
        </div>

      

        <p
          className="
            mt-2
            text-sm
            text-[#8d8d8d]
          "
        >
          Age {story.age}
        </p>
      </div>
      <blockquote
        className="
          relative
          z-10
          mt-8
          text-[17px]
          leading-9
          text-[#5f6572]
        "
      >
        &quot;{story.review}&quot;
      </blockquote>

  
      <div
        className="
          relative
          z-10
          mt-10
          pt-4
          border-t
          border-[#E8DED6]
          flex
          items-center
          justify-between
        "
      >
        <div>
          <p
            className="
              text-[11px]
              uppercase
              tracking-[0.25em]
              text-gray-400
            "
          >
            Treatment
          </p>

          <p
            className="
              mt-2
              font-medium
              text-[#2d2d2d]
            "
          >
            {story.treatment}
          </p>
        </div>

        <div className="text-right">
          <p
            className="
              text-[11px]
              uppercase
              tracking-[0.25em]
              text-gray-400
            "
          >
            Duration
          </p>

          <p
            className="
              mt-2
              font-medium
              text-[#2d2d2d]
            "
          >
            {story.duration}
          </p>
        </div>
      </div>
    </article>
  );
}

export default PatientStoryCard;