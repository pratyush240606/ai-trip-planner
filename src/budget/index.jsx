import React, { useState } from 'react'
import { Button } from '@/components/ui/button'

function BudgetCalculator() {
  const [destination, setDestination] = useState('')
  const [days, setDays] = useState('')
  const [people, setPeople] = useState('')
  const [budget, setBudget] = useState(null)

  const calculateBudget = () => {
    if (!destination || !days || !people) {
      alert('Please fill all fields!')
      return
    }

    const perPersonPerDay = {
      hotel: 1500,
      food: 800,
      transport: 500,
      activities: 600,
      misc: 300
    }

    const total = (
      perPersonPerDay.hotel +
      perPersonPerDay.food +
      perPersonPerDay.transport +
      perPersonPerDay.activities +
      perPersonPerDay.misc
    ) * parseInt(days) * parseInt(people)

    setBudget({
      hotel: perPersonPerDay.hotel * days * people,
      food: perPersonPerDay.food * days * people,
      transport: perPersonPerDay.transport * days * people,
      activities: perPersonPerDay.activities * days * people,
      misc: perPersonPerDay.misc * days * people,
      total
    })
  }

  const inputClass = 'w-full border rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 dark:bg-gray-800 dark:text-white dark:border-gray-600'

  return (
    <div className='sm:px-10 md:px-32 lg:px-56 px-5 mt-10'>
      <h2 className='font-bold text-3xl'>💰 Trip Budget Calculator</h2>
      <p className='text-gray-500 mt-2'>Estimate your trip expenses easily!</p>

      <div className='mt-10 flex flex-col gap-5 max-w-md'>
        <div>
          <h2 className='font-medium mb-2'>Destination</h2>
          <input
            type='text'
            placeholder='e.g. Goa, Delhi, Mumbai'
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <h2 className='font-medium mb-2'>Number of Days</h2>
          <input
            type='number'
            placeholder='e.g. 3'
            value={days}
            onChange={(e) => setDays(e.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <h2 className='font-medium mb-2'>Number of People</h2>
          <input
            type='number'
            placeholder='e.g. 2'
            value={people}
            onChange={(e) => setPeople(e.target.value)}
            className={inputClass}
          />
        </div>

        <Button onClick={calculateBudget}>Calculate Budget 💰</Button>
      </div>

      {budget && (
        <div className='mt-10 max-w-md'>
          <h2 className='font-bold text-xl mb-4'>Budget Breakdown for {destination}</h2>
          <div className='flex flex-col gap-3'>
            <div className='flex justify-between p-3 bg-blue-50 dark:bg-blue-950 rounded-lg'>
              <span>🏨 Hotel</span>
              <span className='font-bold'>₹{budget.hotel.toLocaleString()}</span>
            </div>
            <div className='flex justify-between p-3 bg-green-50 dark:bg-green-950 rounded-lg'>
              <span>🍔 Food</span>
              <span className='font-bold'>₹{budget.food.toLocaleString()}</span>
            </div>
            <div className='flex justify-between p-3 bg-yellow-50 dark:bg-yellow-950 rounded-lg'>
              <span>🚗 Transport</span>
              <span className='font-bold'>₹{budget.transport.toLocaleString()}</span>
            </div>
            <div className='flex justify-between p-3 bg-purple-50 dark:bg-purple-950 rounded-lg'>
              <span>🎯 Activities</span>
              <span className='font-bold'>₹{budget.activities.toLocaleString()}</span>
            </div>
            <div className='flex justify-between p-3 bg-red-50 dark:bg-red-950 rounded-lg'>
              <span>🛍️ Misc</span>
              <span className='font-bold'>₹{budget.misc.toLocaleString()}</span>
            </div>
            <div className='flex justify-between p-4 bg-gray-900 text-white rounded-lg mt-2'>
              <span className='font-bold text-lg'>Total</span>
              <span className='font-bold text-lg'>₹{budget.total.toLocaleString()}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default BudgetCalculator