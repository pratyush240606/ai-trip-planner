import React, { useState, useEffect } from 'react'
import { db } from '@/service/firebaseConfig'
import { collection, addDoc, getDocs, deleteDoc, doc, query, where } from 'firebase/firestore'
import { toast } from 'sonner'

function FavouritePlaces() {
  const [places, setPlaces] = useState([])
  const [placeName, setPlaceName] = useState('')
  const [loading, setLoading] = useState(false)
  const user = JSON.parse(localStorage.getItem('user'))

  useEffect(() => {
    getFavourites()
  }, [])

  const getFavourites = async () => {
    if (!user) return
    const q = query(collection(db, 'Favourites'), where('userEmail', '==', user?.email))
    const snapshot = await getDocs(q)
    const list = []
    snapshot.forEach(doc => list.push({ id: doc.id, ...doc.data() }))
    setPlaces(list)
  }

  const addFavourite = async () => {
    if (!placeName) {
      toast('Please enter a place name!')
      return
    }
    setLoading(true)
    await addDoc(collection(db, 'Favourites'), {
      placeName,
      userEmail: user?.email,
      createdAt: new Date().toISOString()
    })
    setPlaceName('')
    toast('Added to favourites! ❤️')
    getFavourites()
    setLoading(false)
  }

  const removeFavourite = async (id) => {
    await deleteDoc(doc(db, 'Favourites', id))
    toast('Removed from favourites!')
    getFavourites()
  }

  return (
    <div className='p-5 border rounded-xl mt-5'>
      <h2 className='font-bold text-xl mb-4'>❤️ Favourite Places</h2>
      
      <div className='flex gap-2 mb-4'>
        <input
          type='text'
          placeholder='Enter place name...'
          value={placeName}
          onChange={(e) => setPlaceName(e.target.value)}
          className='border rounded-lg p-2 text-sm w-full focus:outline-none focus:ring-2 focus:ring-red-300'
        />
        <button
          onClick={addFavourite}
          disabled={loading}
          className='bg-red-500 text-white px-4 py-2 rounded-lg text-sm hover:bg-red-600'
        >
          Add ❤️
        </button>
      </div>

      {places.length == 0 ? (
        <p className='text-gray-400 text-sm text-center py-4'>No favourite places yet!</p>
      ) : (
        <div className='flex flex-col gap-2'>
          {places.map((place, index) => (
            <div key={index} className='flex justify-between items-center p-3 bg-red-50 dark:bg-red-950 rounded-lg'>
              <div>
                <p className='font-medium'>📍 {place.placeName}</p>
              </div>
              <button
                onClick={() => removeFavourite(place.id)}
                className='text-red-500 hover:text-red-700 text-sm'
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default FavouritePlaces