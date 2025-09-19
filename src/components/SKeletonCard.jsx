import React from "react";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

const SkeletonCard = () => {
  return (
    <div className="card">
      {/* Left side */}
      <div className="card-left">
        {/* Avatar/Icon */}
        <div className="card-img-container img-icon">
          <Skeleton circle width={60} height={60} />
        </div>

        {/* Name and Details */}
        <div className="cardNameDetailContainer">
          <Skeleton width={150} height={20} style={{ marginBottom: "5px" }} />{" "}
          {/* Name */}
          <Skeleton width={100} height={16} /> {/* Details */}
        </div>
      </div>
    </div>
  );
};

export default SkeletonCard;
