import { ServiceReview } from "@/utils/interface";
import { IoStar } from "react-icons/io5";

interface Props {
  review: ServiceReview;
}

function ReviewCard({
  review,
}: Props) {
  return (
    <div
      className="
        bg-[#fbf6f1]
        border border-[#efe3dd]
        rounded-[28px]
        p-6
      "
    >
      <div className="flex gap-1 text-brand mb-4">
        {Array.from({
          length: review.rating,
        }).map((_, idx) => (
          <IoStar key={idx} size={16} />
        ))}
      </div>

      <p className="text-gray-500 leading-7 italic">
        &quot;{review.review}&quot;
      </p>

      <div className="mt-6 pt-4 border-t border-[#efe3dd]">
        <p className="font-medium text-[#2d2d2d]">
          {review.name}
        </p>
      </div>
    </div>
  );
}

export default ReviewCard;