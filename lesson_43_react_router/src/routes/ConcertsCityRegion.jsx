import React from "react";
import { useParams } from "react-router";

export default function ConcertsCityRegion() {
  const { city, region } = useParams();

  return (
    <div>
      Concerts City Region: {city}, {region}
    </div>
  );
}
