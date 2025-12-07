import React from "react";
import { Link } from "react-router-dom";
const CountryCard = ({
  images,
  officialName,
  population,
  region,
  capital,
  data,
}) => {
  return (
    <Link className="country-card" to={`/${officialName}`} state={data}>
      <div className="flag-container">
        <img src={images} alt={officialName} />
      </div>
      <div className="card-text">
        <h3 className="card-title">{officialName}</h3>
        <p>
          <b>Population: </b>
          {population}
        </p>
        <p>
          <b>Region: </b>
          {region}
        </p>
        <p>
          <b>Capital: </b>
          {capital}
        </p>
      </div>
    </Link>
  );
};
export default CountryCard;
