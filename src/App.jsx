
import { Suspense } from 'react'
import './App.css'
import Countries from './Components/Countries/Countries'


const countriesPromise = fetch('https://openapi.programming-hero.com/api/all')
.then (response => response.json())

function App() {


  return (
    <>
      <h1>React World on the go.....</h1>

      <Suspense fallback={<h4>The WORLD is loading....</h4>}>
          <Countries countriesPromise = {countriesPromise}></Countries>
      </Suspense>
      
      
    </>
  )
}

export default App
