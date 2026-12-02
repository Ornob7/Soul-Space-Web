"use client"

import { Star } from "lucide-react";

const StarRating = ({ rating = 0, reviews = 0 }) => {
  const totalStars = 5;

  return (
    <div className="flex items-center gap-2 text-sm">
      {/* Rating Number */}
      <span className="font-medium">{rating.toFixed(1)}</span>

      {/* Stars */}
      <div className="flex">
        {[...Array(totalStars)].map((_, index) => {
          const starValue = index + 1;

          if (rating >= starValue) {
            // Full star
            return (
              <Star
                key={index}
                size={16}
                className="text-yellow-400 fill-yellow-400"
              />
            );
          } else if (rating >= starValue - 0.5) {
            // Half star
            return (
              <Star
                key={index}
                size={16}
                className="text-yellow-400 fill-yellow-400 opacity-50"
              />
            );
          } else {
            // Empty star
            return (
              <Star
                key={index}
                size={16}
                className="text-gray-400"
              />
            );
          }
        })}
      </div>

      {/* Reviews */}
      <span className="text-gray-400">({reviews})</span>
    </div>
  );
};

export default StarRating;
