import React from 'react';

const Country = ({ country }) => {
    // console.log(country)
    return (
        <div>
            <img src={country?.flags?.flags?.png} alt={country.flags.flags.alt} />
            <h3>Name : {country.name.common}</h3>
            <p>Population : {country.population.population}</p>
            <p>Capital : {country.capital.capital}</p>
            <p>Languages : {country.languages.languages.eng}</p>
        </div>
    );
};

export default Country;