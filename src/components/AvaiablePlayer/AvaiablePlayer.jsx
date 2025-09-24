import React, { use } from 'react'
import PlayerCard from './PlayerCard/PlayerCard'

const AvaiablePlayer = ({
  players,
  setBlance,
  blance,
  setPuschasedPlayer,
  purchasedPlayer,
}) => {
  const playerData = use(players)

  return (
    <div className="bg-base-100 mx-auto my-3 grid max-w-[1200px] grid-cols-3 gap-5">
      {playerData.map((player) => (
        <PlayerCard
          player={player}
          setBlance={setBlance}
          blance={blance}
          setPuschasedPlayer={setPuschasedPlayer}
          purchasedPlayer={purchasedPlayer}
        />
      ))}
    </div>
  )
}

export default AvaiablePlayer
