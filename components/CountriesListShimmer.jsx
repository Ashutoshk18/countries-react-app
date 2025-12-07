import React from "react";
import "./CountriesListShimmer.css";
export default function CountriesListShimmer() {
  //   const array = new Array(10).fill(undefined).map((comp, idx) => {
  //     return <div key={idx} className="country-card"></div>;
  //   });
  const array = Array.from({ length: 10 }).map((comp, idx) => {
    return (
      <div key={idx} className="country-card shimmer-card">
        <div className="flag-container"></div>
        <div className="card-text">
          <h3 className="card-title"></h3>
          <p></p>
          <p></p>
          <p></p>
        </div>
      </div>
    );
  });
  return <div className="countries-container">{array}</div>;
}
