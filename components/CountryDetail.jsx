import React, { useContext, useEffect, useState } from "react";
import { ThemeContext } from "../contexts/ThemeContext";
import {
  Link,
  useLocation,
  useOutletContext,
  useParams,
} from "react-router-dom";
import CountryDetailShimmer from "./CountryDetailShimmer";
import "./CountriesListShimmer.css";
import "./CountryDetailShimmer.css";
export default function CountryDetail() {
  const params = useParams();
  // const [isDark] = useOutletContext();
  const [isDark] = useContext(ThemeContext);
  // console.log(params);
  const countryName = params.country;
  // console.log(countryName);

  //Data passed by country Card as state through [Link]
  // const location = useLocation();
  // Destructure it!!
  const { state } = useLocation();
  // console.log(state);
  // console.log({ state });
  const [countryData, setCountryData] = useState(null);
  const [notFound, setNotFound] = useState(false);

  function updateCountryData(data) {
    setCountryData({
      flag: data.flags.svg,
      name: data.name.common,
      nativeName: data.name.nativeName
        ? Object.values(data.name.nativeName)[0].common
        : data.name.common,
      population: data.population.toLocaleString("en-IN"),
      region: data.region,
      subRegion: data.subregion ? data.subregion : "---",
      capital: data.capital?.[0] ?? "---",
      tld: data.tld[0],
      currencies: data.currencies
        ? Object.values(data.currencies)
            .map((currency) => {
              return currency.name;
            })
            .join(", ")
        : "---",
      languages: data.languages
        ? Object.values(data.languages).join(", ")
        : "---",
      borders: [],
    });
    // data.borders.map((border) => {
    //   fetch(`https://restcountries.com/v3.1/alpha/${border}`)
    //     .then((res) => res.json())
    //     .then(([borderCountry]) => {
    //       setCountryData((prevState) => ({
    //         ...prevState,
    //         borders: [...prevState.borders, borderCountry.name.common],
    //       }));
    //     });
    // });

    if (!data.borders) {
      data.borders = [];
    }
    // the above code is correct be we have a better version to save from some extra reloading
    Promise.all(
      data.borders.map((border) => {
        // the below line is returning an array of promises
        return fetch(`https://restcountries.com/v3.1/alpha/${border}`)
          .then((res) => res.json())
          .then(([borderCountry]) => borderCountry.name.common);
      })
    ).then((allBorders) => {
      //Put this function inside [setTimeout] because sometimes react loads this first even before the prior code is loaded.
      setTimeout(() => {
        setCountryData((prevState) => ({ ...prevState, allBorders }));
      });
    });
  }

  useEffect(() => {
    if (state) {
      updateCountryData(state);
      return;
    } else {
      fetch(`https://restcountries.com/v3.1/name/${countryName}?fullText=true`)
        .then((res) => res.json())
        .then(([data]) => {
          updateCountryData(data);
          //Above we just destructured because we are getting a single object in an array [{}].
          // console.log(data);
        })
        .catch((error) => {
          setNotFound(true);
        });
    }
  }, [countryName]);
  //Dependency array was 'blank' previously but when we were changing by clicking on border countries, the changes were showing in the URL but the page was not updating.
  //Because as we have kept the dependency array blank it loads only on the load of the page, but when we passed the 'countryName' it simply means that it will reload the content of the page whenever countryName gets changed.
  if (notFound) {
    return (
      <div style={{ textAlign: "center" }}>
        <h1>Oops!</h1>
        <h2>Country not found</h2>
      </div>
    );
  }
  return (
    <main className={`${isDark ? "dark" : ""}`}>
      <div className="country-details-container">
        <div className="back-button" onClick={() => history.back()}>
          <a href="#">
            <i className="fa-solid fa-arrow-left-long"></i>&nbsp;Back
          </a>
        </div>
        {countryData === null ? (
          <CountryDetailShimmer />
        ) : (
          <div className="main-container">
            <div className="flag-image">
              <img src={countryData.flag} alt={`${countryData.name} flag`} />
            </div>
            <div className="country-description">
              <div className="country-name">
                <h2>{countryData.name}</h2>
              </div>
              <div className="other-description">
                <div className="part-one">
                  <p>
                    <b>Native Name: {countryData.nativeName}</b>
                    <span className="native-name"></span>
                  </p>
                  <p>
                    <b>Population: {countryData.population}</b>
                    <span className="population"></span>
                  </p>
                  <p>
                    <b>Region: {countryData.region}</b>
                    <span className="region"></span>
                  </p>
                  <p>
                    <b>Sub Region: {countryData.subRegion} </b>
                    <span className="sub-region"></span>
                  </p>
                  <p>
                    <b>Capital:{countryData.capital} </b>
                    <span className="capital"></span>
                  </p>
                </div>
                <div className="part-two">
                  <p>
                    <b>Top Level Domain: {countryData.tld}</b>
                    <span className="top-level-domain"></span>
                  </p>
                  <p>
                    <b>Currencies:&nbsp;</b>
                    <span className="currencies">{countryData.currencies}</span>
                  </p>
                  <p>
                    <b>Languages:&nbsp;</b>
                    <span className="languages">{countryData.languages}</span>
                  </p>
                </div>
              </div>
              {/* It will only be showed when there exists borders of the country */}
              {countryData.borders.length !== 0 && (
                <div className="border-countries">
                  <b style={{ marginBlock: "auto" }}>Border Countries:</b>&nbsp;
                  {countryData.borders.map((border) => (
                    <Link key={border} to={`/${border.toLowerCase()}`}>
                      {border}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
