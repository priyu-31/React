import React from "react";
import { Bookmark } from "lucide-react";

export default function Card({
  brand,
  logo,
  post,
  date,
  pay,
  location,
  tag1,
  tag2,
}) {
  return (
    <div className="card">
      <div className="top">
        <img src={logo} alt="" />
        <button>
          Save <Bookmark size={12} />
        </button>
      </div>
      <div className="center">
        <h2>
          {brand}
          <span>{date}</span>
        </h2>
        <h2>{post}</h2>
        <div className="tag">
          <h4>{tag1}</h4>
          <h4>{tag2}</h4>
        </div>
      </div>
      <div className="bottom">
        <div>
          <div>
            <h3>{pay}</h3>
            <p>{location}</p>
            <button>Apply Now</button>
          </div>
        </div>
      </div>
    </div>
  );
}
