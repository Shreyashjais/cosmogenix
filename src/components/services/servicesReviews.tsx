import { ServiceReview } from "@/utils/interface";
import ReviewCard from "./reviewCard";

interface Props {
  reviews: ServiceReview[];
}

function ServiceReviews({ reviews }: Props) {
  return (
    <section>
      <div className="mb-6">
        <h2 className="text-2xl font-serif mt-3 text-[#2d2d2d]">
          What Our Clients Say
        </h2>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {reviews.map((review) => (
          <ReviewCard key={review.name} review={review} />
        ))}
      </div>
    </section>
  );
}

export default ServiceReviews;
