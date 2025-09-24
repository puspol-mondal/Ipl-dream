import React, { useState } from 'react'
import { toast } from 'react-toastify'

const PlayerCard = ({
  player,
  setBlance,
  blance,
  setPuschasedPlayer,
  purchasedPlayer,
}) => {
  const [isSelected, setIsSelected] = useState(false)
  const handelSelected = (player) => {
    if (blance < player.price) {
      toast('Not Enough coin')
      return
    }
    if (purchasedPlayer.length === 6) {
      toast('6 Player Done')
      return
    }
    setIsSelected(true)
    setBlance(blance - player.price)

    setPuschasedPlayer([...purchasedPlayer, player])
  }
  return (
    <div className="card bg-base-100 p-4 shadow-sm">
      <figure>
        <img
          className="h-[250px] w-full rounded-2xl object-cover"
          src={player.image}
          alt="Shoes"
        />
      </figure>
      <div className="mt-4">
        <div className="flex gap-5">
          <div className="flex flex-col justify-center">
            <img
              className="h-5 w-5 object-cover"
              src="../../../../src/assets/user.png"
              alt=""
            />
          </div>
          <h2 className="card-title text-[20px] font-bold">{player.name}</h2>
        </div>
        <div className="my-2 flex w-[80%] justify-between">
          <div className="flex gap-3 py-1">
            <div className="flex flex-col justify-center">
              <img
                className="h-4 w-4 object-cover"
                src="../../../../src/assets/Group.png"
                alt=""
              />
            </div>
            <p className="font-light text-[#131313]">{player.country}</p>
          </div>
          <div>
            <p className="rounded-md bg-[#f3f3f3] px-2 py-1">All-Rounder</p>
          </div>
        </div>
        <hr className="text-[#f3f3f3]" />

        <div className="mt-4">
          <div className="flex gap-2">
            <p className="font-bold">Rating</p>
            <p className="">{player.rating}</p>
          </div>
          <div className="flex justify-between">
            <p className="text-[16px] font-semibold">Left-Hand-Bat</p>
            <p className="text-[16px] text-[#131313]">Left-Hand-Bat</p>
          </div>
          <div className="my-2 flex justify-between">
            <div className="mt-1 text-[16px] font-semibold">
              <span>Price: $</span>
              <span>{player.price}</span>
            </div>
            <button
              disabled={isSelected}
              onClick={() => {
                handelSelected(player)
              }}
              className="rounded-md border-1 border-[#f3f3f3] bg-[#fff] px-2 py-1 text-[16px]"
            >
              {isSelected ? 'Selected' : 'Choose Player'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PlayerCard
