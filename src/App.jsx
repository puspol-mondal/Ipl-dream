import { Suspense, useState } from 'react'
import './App.css'
import { ToastContainer } from 'react-toastify'

import AvaiablePlayer from './components/AvaiablePlayer/AvaiablePlayer'
import Header from './components/Header/Header'
import SelectedPlayer from './components/SelectedPlayer/SelectedPlayer'

const fetchPlayer = async () => {
  const player = await fetch('/players.json')
  return player.json()
}
const players = fetchPlayer()
function App() {
  const [toggle, setToggle] = useState(true)
  const [blance, setBlance] = useState(600000000)
  const [purchasedPlayer, setPuschasedPlayer] = useState([])
  const removePlayer = (e) => {
    const filterd = purchasedPlayer.filter((pl) => pl.id != e.id)
    setPuschasedPlayer(filterd)
    setBlance(blance + e.price)
  }
  const addMore = (e) => {
    console.log(e)
  }

  return (
    <>
      <Header blance={blance} />

      <div className="bg-base-100 mx-auto mt-7 flex max-w-[1200px] justify-between align-middle">
        <h1 className="text-[28px] font-bold text-[#131313]">
          {toggle
            ? 'Available Players'
            : `Selected Players (${purchasedPlayer.length}/6)`}
        </h1>
        <div className="">
          <button
            onClick={() => {
              setToggle(true)
            }}
            className={`rounded-l-2xl border-1 border-gray-100 ${toggle === true ? 'bg-[#E7FE29]' : ''} px-[10px] py-1 text-[16px] font-semibold`}
          >
            Available
          </button>
          <button
            onClick={() => {
              setToggle(false)
            }}
            className={`rounded-r-2xl border-1 border-gray-100 ${toggle === false ? 'bg-[#E7FE29]' : ''} px-[10px] py-1 text-[16px] font-semibold`}
          >
            Selected ({purchasedPlayer.length})
          </button>
        </div>
      </div>
      {toggle == true ? (
        <Suspense
          fallback={<span className="loading loading-dots loading-xl"></span>}
        >
          <AvaiablePlayer
            players={players}
            setBlance={setBlance}
            blance={blance}
            setPuschasedPlayer={setPuschasedPlayer}
            purchasedPlayer={purchasedPlayer}
          />
        </Suspense>
      ) : (
        <Suspense
          fallback={<span className="loading loading-dots loading-xl"></span>}
        >
          <SelectedPlayer
            purchasedPlayer={purchasedPlayer}
            removePlayer={removePlayer}
            setToggle={setToggle}
          />
        </Suspense>
      )}

      <ToastContainer />
    </>
  )
}

export default App
