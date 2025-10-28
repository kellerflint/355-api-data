import { useState, useEffect } from 'react'
import './App.css'

function App() {

  const [countries, setCountries] = useState([])

  const ENDPOINT = "https://restcountries.com/v3.1/independent?status=true&fields=languages,capital"

  useEffect(()=> {
    fetch(ENDPOINT)
      .then(res => res.json())
      .then(data => {
        console.log(data)
        setCountries(data)
        console.log(countries) // what will the value be?
      })
  }, [])

  return (
    <>
      {countries.map((item, index) => {
        return (
          <div key={index} className='item'>
            <p>{item.capital}</p>
          </div>)
      })}
    </>
  )
}

export default App
