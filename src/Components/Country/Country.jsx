import React, { useState } from "react";
import './Country.css'

const Country = ({country, handleVisitedCountries, handleVisitedFlags}) => {
    
    const [visited, setVisited] = useState(false)
    const handleVisited = () => {
        setVisited(!visited)
        handleVisitedCountries(country)
    }


    const {
        name: {common},
        flags:{flags:{png}},
        flags:{flags:{alt}},
        capital:{capital},
        population:{population},
        continents:{continents},
        area:{area}
    } = country

    return (
        <div className={`country flex ${visited && 'country-visited'}`}>
            <img src={png} alt={alt} />
            <h3>Name: {common}</h3>
            <h5>Capital: {capital}</h5>
            <h5>Continent: {continents}</h5>
            <h5>Population: {population}</h5>
            <h5>Area: {area} which implies that the country is a {area>30000 ? "big Country": "small Country"}</h5>
            <button onClick={handleVisited}>{visited? 'visited' : 'unvisited'}</button>
            <button onClick={()=> {handleVisitedFlags(country.flags.flags.png)}}>Add Visited Flag</button>
        </div>
    );
};

export default Country;