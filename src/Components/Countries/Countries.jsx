
import React, { use, useState } from 'react';
import Country from '../Country/Country';
import './Countries.css'

const Countries = ({countriesPromise}) => {

    const useCountriesData = use(countriesPromise)
    const countries = useCountriesData.countries
    
    const [visitedCountries, setVisitedCountries] = useState([])

    const [visitedFlags, setVisitedFlags] = useState([])

    const handleVisitedCountries = (country) => {
        console.log('HandleVisitedClicked', country)
        const newVisitedCountries = [...visitedCountries, country]
        setVisitedCountries(newVisitedCountries)
    }

    const handleVisitedFlags = (flag) => {
        console.log('HandleFlagsClicked', flag)
        const newVisitedFlags = [...visitedFlags, flag]
        setVisitedFlags(newVisitedFlags)
    }

    return (
        <div>
            <h1>In the Countries: {countries.length}</h1>
            <h3>Total Visited Countries: {visitedCountries.length}</h3>
            <ol>
                {
                    visitedCountries.map(visitedCountry => <li key={visitedCountry.ccn3.ccn3}>{visitedCountry.name.common}</li>)
                }
            </ol>
            <div className='visited-flags-container'>
                {
                    visitedFlags.map((visitedFlag, index) => <img key={index} src={visitedFlag}></img>)
                }
            </div>

            <div id='countries'>
                {
                countries.map(country => <Country handleVisitedCountries={handleVisitedCountries} handleVisitedFlags={handleVisitedFlags} key={country.ccn3.ccn3} country={country}></Country>)
                }
            </div>
        </div>
    );
};

export default Countries;