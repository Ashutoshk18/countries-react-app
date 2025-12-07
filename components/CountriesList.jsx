import React, { useEffect, useState } from "react";
import CountriesData from "../countries.js";
import CountryCard from "./CountryCard";
import CountriesListShimmer from "./CountriesListShimmer.jsx";
export default function CountriesList({ query }) {
  //Below line will stop it form requesting multiple times.
  // if (data.length === 0) {
  //   fetch("https://randomuser.me/api/")
  //     .then((response) => {
  //       return response.json();
  //     })
  //     .then((data) => {
  //       console.log(data);
  //       setData(
  //         data
  //       ); /*-> Writing this line will make the page request for multiple times*/
  //     });
  // }
  const array = CountriesData.filter((country) => {
    return (
      country.name.common.toLowerCase().includes(query) ||
      country.region.toLowerCase().includes(query)
    );
  }).map((country) => {
    return (
      <CountryCard
        key={country.name.common}
        images={country.flags.svg}
        officialName={country.name.common}
        population={country.population.toLocaleString("en-IN")}
        region={country.region}
        capital={country.capital?.[0] ?? "No Capital"}
        data={country}
      />
    );
  });
  return (
    <>
      {!CountriesData.length ? (
        <CountriesListShimmer />
      ) : (
        <div className="countries-container">
          {/* To render multiple components we can store the components in an array and then pass it */}
          {array}
        </div>
      )}
    </>
  );
}
