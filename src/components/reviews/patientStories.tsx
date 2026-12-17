import { patientStories } from "@/utils/constant";
import PatientStoryCard from "./patientStoryCard";

function PatientStories() {
  return (
    <section className="py-14">
      <div className="mb-12">
        <p className="text-xs uppercase tracking-[0.3em] text-brand">
          Transformations
        </p>

        <h2 className="text-3xl md:text-4xl font-serif text-[#2d2d2d] mt-3">
          Patient Stories
        </h2>

        <p className="text-gray-500 max-w-2xl mt-4 leading-8">
          Every treatment journey is unique. Discover how our
          patients achieved healthier skin, stronger hair,
          and renewed confidence through personalized care.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {patientStories.map((story) => (
          <PatientStoryCard
            key={story.id}
            story={story}
          />
        ))}
      </div>
    </section>
  );
}

export default PatientStories;