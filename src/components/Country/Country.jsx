import React, { useState } from 'react';
import './Country.css';

const Country = ({ country, handleVisitedCountries, handleVisitedFlag }) => {
    // console.log(country.area.area);
    const [visited, setVisited] = useState(false);
    // console.log(handleVisitedCountries);

    const handleVisited = () => {
        // console.log('Button Clicked');

        // setVisited(true);

        //one way

        // if(visited){
        //     setVisited(false);
        // }
        // else{
        //     setVisited(true);
        // }

        //2nd way
        // setVisited(visited ? false:true);


        //3rd way
        setVisited(!visited);
        handleVisitedCountries(country);
    }
    return (
        <div className={`country ${visited && `country-visited`}`}>
            <img src={country?.flags?.flags?.png} alt={country.flags.flags.alt} />
            <h3>Name : {country.name.common}</h3>
            <p>Population : {country.population.population}</p>
            <p>Capital : {country.capital.capital}</p>
            <p>Languages : {country.languages.languages.eng}</p>
            <p>Area : {country.area.area} {
                country.area.area > 300000 ? "Big Country" : "Small Country"
            }</p>
            <button onClick={handleVisited}>
                {visited? 'Visited':'Not Visited' }

            </button>
            <button onClick={() => {handleVisitedFlag(country?.flags?.flags?.png)}}>
                Add Visited Flag
            </button>
        </div>
    );
};

export default Country;