import { useState } from 'react'
import QRCode from 'react-qr-code'

const API_KEY = "1327816b621f43cb9a931cd6366e4e4a"
const isMobile = window.innerWidth < 600;

const translations = {
  en: {
    enterCity: 'Enter a city name',
    placeholder: 'e.g. Tallinn, Paris, Tokyo',
    button: 'Find a spot',
    loading: 'Searching...',
    mapNote: 'Open with your phone to see it on the Google Map!',
    errorCity: 'City not found',
    errorPOI: 'No sights found in this city',
    errorGeneral: 'Enter the city name',
  },
  et: {
    enterCity: 'Sisesta linna nimi',
    placeholder: 'nt. Tallinn, Pariis, Tokyo',
    button: 'Leia koht',
    loading: 'Otsin...',
    mapNote: 'Ava telefoniga Google Mapsis!',
    errorCity: 'Linna ei leitud',
    errorPOI: 'Selles linnas ei leitud vaatamisväärsusi',
    errorGeneral: 'Kirjutage linna nimi',
  },
  ru: {
    enterCity: 'Введите название города',
    placeholder: 'например, Таллинн, Париж, Токио',
    button: 'Найти место',
    loading: 'Поиск...',
    mapNote: 'Откройте на телефоне, чтобы увидеть в Google Картах!',
    errorCity: 'Город не найден',
    errorPOI: 'В этом городе не найдено достопримечательностей',
    errorGeneral: 'Введите название города',
  }
}

function UniversalQR({ darkMode, language, setLanguage }) {
  const [city, setCity] = useState('')
  const [qrText, setQrText] = useState('')
  const [place, setPlace] = useState(null)
  const [description, setDescription] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const t = translations[language]

  const handleSearch = async () => {
    setPlace(null)
    setQrText('')
    setError('')
    setDescription('')
    setLoading(true)

    try {
      const geoRes = await fetch(
        `https://api.geoapify.com/v1/geocode/search?text=${encodeURIComponent(city)}&limit=1&apiKey=${API_KEY}`
      )
      const geoData = await geoRes.json()

      if (!geoData.features.length) {
        setError('city')
        setLoading(false)
        return
      }

      const { lat, lon } = geoData.features[0].properties

      const poiRes = await fetch(
        `https://api.geoapify.com/v2/places?categories=tourism.sights&filter=circle:${lon},${lat},5000&limit=20&apiKey=${API_KEY}`
      )
      const poiData = await poiRes.json()

      if (!poiData.features.length) {
        setError('poi')
        setLoading(false)
        return
      }

      const random = poiData.features[Math.floor(Math.random() * poiData.features.length)]
      const props = random.properties

      const name = props.name || 'Unknown place'
      const address = props.formatted || 'No address'
      const latPlace = random.geometry.coordinates[1]
      const lonPlace = random.geometry.coordinates[0]
      const mapsLink = `https://www.google.com/maps?q=${latPlace},${lonPlace}`
      const placeId = props.place_id

      setPlace({ name, address, mapsLink })
      setQrText(mapsLink)

      if (placeId) {
        const detailsRes = await fetch(
          `https://api.geoapify.com/v2/place-details?id=${placeId}&apiKey=${API_KEY}`
        )
        const detailsData = await detailsRes.json()

        const details = detailsData?.features?.[0]?.properties
        if (details?.description) {
          setDescription(details.description)
        }
      }
    } catch (err) {
      console.error(err)
      setError('general')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ textAlign: 'center' }}>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          handleSearch()
        }}
      >
        <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{t.enterCity}</h2>

        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder={t.placeholder}
          style={{
            padding: isMobile ? '0.4rem' : '0.5rem',
            width: isMobile ? '90%' : '280px',
            borderRadius: '8px',
            border: '1px solid',
            borderColor: darkMode ? '#666' : '#111',
            backgroundColor: darkMode ? '#222' : '#fff',
            color: darkMode ? '#eee' : '#111',
            marginBottom: '1rem',
            transition: 'all 0.3s ease',
          }}
        />
        <br />

        <button
          type="submit"
          style={{
            padding: isMobile ? '0.4rem 0.8rem' : '0.5rem 1rem',
            fontSize: isMobile ? '0.9rem' : '1rem',
            borderRadius: '8px',
            backgroundColor: darkMode ? '#007bff' : '#007bff',
            color: '#fff',
            border: 'none',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            marginTop: '1rem',
          }}
        >

          {loading ? t.loading : t.button}
        </button>
      </form>

      {error && (
        <p style={{ color: 'red', marginTop: '1rem' }}>
          {t[`error${error.charAt(0).toUpperCase() + error.slice(1)}`]}
        </p>
      )}

      {place && (
        <div style={{ marginTop: '1.5rem' }}>
          <h3>{place.name}</h3>
          <p>{place.address}</p>
          {description && (
            <p style={{
              fontStyle: 'italic',
              marginTop: '0.5rem',
              color: darkMode ? '#ccc' : '#555',
            }}>
              {description}
            </p>
          )}
        </div>
      )}

      {qrText && (
        <div style={{ marginTop: '2rem', display: 'inline-block' }}>
          <QRCode
            value={qrText}
            size={isMobile ? 200 : 256}
            bgColor="transparent"
            fgColor={darkMode ? "#ffffff" : "#000000"}
          />
          <p style={{
            marginTop: '0.5rem',
            fontStyle: 'italic',
            color: darkMode ? '#ccc' : '#555',
          }}>
            {t.mapNote}
          </p>
        </div>
      )}
    </div>
  )
}

export default UniversalQR
