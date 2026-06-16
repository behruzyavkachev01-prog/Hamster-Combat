import React, { useState } from 'react'
import Frame1 from './assets/Frame1.svg'
import Frame2 from './assets/Frame2.png'
import Hamster from './assets/Hamster.png'
import Circle from './assets/Circle.png'

function App() {
  const [balance, setBalance] = useState(0)
  const [level, setLevel] = useState(1)
  const [activeTab, setActiveTab] = useState('exchange')
  
  const maxLevel = 10
  const baseLimit = 100 

  const clicksNeededForNextLevel = baseLimit * Math.pow(3, level - 1)
  const prevLevelsRequirement = level === 1 ? 0 : baseLimit * ((Math.pow(3, level - 1) - 1) / 2)
  const currentLevelProgress = balance - prevLevelsRequirement
  const earnPerTap = Math.pow(2, level - 1)
  const progressPercentage = Math.min((currentLevelProgress / clicksNeededForNextLevel) * 100, 100)

  const increment = () => {
    const newBalance = balance + earnPerTap
    setBalance(newBalance)

    const nextLevelRequirement = prevLevelsRequirement + clicksNeededForNextLevel
    if (newBalance >= nextLevelRequirement && level < maxLevel) {
      setLevel((prevLevel) => prevLevel + 1)
    }
  }

  return (
    <div className='min-h-screen bg-[#2C2F35] p-5 pb-28 select-none relative'>

      <h1 className='font-semibold text-center text-[30px] text-white mb-6'>
        Hamster Kombat
      </h1>

      <div className='flex items-center justify-between mb-8'>
        <div className='flex items-center gap-3'>
          <img className='w-10 h-10 mt-7' src={Frame1} alt='Frame 1' />
          <h1 className='font-semibold text-white text-xl mt-7'>Your name</h1>
        </div>

        <img className='h-10 mt-7' src={Frame2} alt='Frame 2' />
      </div>

      <div className='flex flex-col items-center'>
        <div className='flex gap-3 mb-7'>
          <div className='bg-[#2A2D34] px-4 py-2 rounded-2xl text-center min-w-27.5'>
            <p className='text-xs text-gray-400'>Earn per tap</p>
            <p className='text-yellow-400 font-bold text-lg'>+{earnPerTap}</p>
          </div>

          <div className='bg-[#2A2D34] px-4 py-2 rounded-2xl text-center min-w-27.5'>
            <p className='text-xs text-gray-400'>To level up</p>
            <p className='text-white font-bold text-lg'>
              {Math.max(0, Math.ceil((prevLevelsRequirement + clicksNeededForNextLevel) - balance))}
            </p>
          </div>

          <div className='bg-[#2A2D34] px-4 py-2 rounded-2xl text-center min-w-27.5'>
            <p className='text-xs text-gray-400'>Profit per hour</p>
            <p className='text-green-400 font-bold text-lg'>+1000</p>
          </div>
        </div>  

        <p className='text-4xl font-bold text-white mb-4'>
          {balance}
        </p>

        <div className='w-full max-w-87.5 mb-10 px-2'>
          <div className='flex justify-between items-center mb-2 text-sm text-gray-300 font-medium'>
            <span className='cursor-pointer hover:text-white flex items-center gap-1'>
              Epic <span className='text-xs'>&gt;</span>
            </span>
            <span>
              Level <strong className='text-white'>{level}/{maxLevel}</strong>
            </span>
          </div>
          
          <div className='w-full h-4 bg-[#23262C] rounded-full overflow-hidden border border-gray-700/30 p-0.5'>
            <div 
              className='h-full rounded-full bg-linear-to-r from-[#A3E635] via-[#A855F7] to-[#3B82F6] transition-all duration-300 ease-out'
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>
        </div>

        <div className='flex justify-center'>
          <div
            onClick={increment}
            className='relative w-75 h-75 flex items-center justify-center cursor-pointer active:scale-95 transition-transform'
          >
            <img className='absolute w-full h-full' src={Circle} alt='Circle' />
            <img className='relative z-10 w-45 h-67.5' src={Hamster} alt='Hamster' />
          </div>
        </div>
      </div>

      <div className='mt-10 mx-auto w-full max-w-md bg-[#23262C] rounded-2xl p-2 flex justify-between items-center border border-gray-800/50 shadow-lg'>
        
        <button 
          onClick={() => setActiveTab('exchange')}
          className={`flex-1 flex flex-col items-center py-3 rounded-xl transition-all ${
            activeTab === 'exchange' ? 'bg-[#2A2D34] text-white' : 'text-gray-400'
          }`}
        >
          <span className='text-[13px] font-medium'>Exchange</span>
        </button>

        <button 
          onClick={() => setActiveTab('mine')}
          className={`flex-1 flex flex-col items-center py-3 rounded-xl transition-all ${
            activeTab === 'mine' ? 'bg-[#2A2D34] text-white' : 'text-gray-400'
          }`}
        >
          <span className='text-[13px] font-medium'>Mine</span>
        </button>

        <button 
          onClick={() => setActiveTab('friends')}
          className={`flex-1 flex flex-col items-center py-3 rounded-xl transition-all ${
            activeTab === 'friends' ? 'bg-[#2A2D34] text-white' : 'text-gray-400'
          }`}
        >
          <span className='text-[13px] font-medium'>Friends</span>
        </button>

        <button 
          onClick={() => setActiveTab('earn')}
          className={`flex-1 flex flex-col items-center py-3 rounded-xl transition-all ${
            activeTab === 'earn' ? 'bg-[#2A2D34] text-white' : 'text-gray-400'
          }`}
        >
          <span className='text-[13px] font-medium'>Earn</span>
        </button>

        <button 
          onClick={() => setActiveTab('airdrop')}
          className={`flex-1 flex flex-col items-center py-3 rounded-xl transition-all ${
            activeTab === 'airdrop' ? 'bg-[#2A2D34] text-white' : 'text-gray-400'
          }`}
        >
          <span className='text-[13px] font-medium'>Airdrop</span>
        </button>

      </div>

    </div>
  )
}

export default App