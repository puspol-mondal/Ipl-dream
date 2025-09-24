import React from 'react'

const SelectedPlayer = ({ purchasedPlayer, removePlayer, setToggle }) => {
  const handelRemove = (splayer) => {
    removePlayer(splayer)
  }

  return (
    <div className="bg-base-100 mx-auto my-10 max-w-[1200px]">
      {purchasedPlayer.map((splayer) => (
        <div className="flex items-center rounded-lg bg-white p-4 shadow">
          <div className="mr-4 h-10 w-10 rounded-md bg-gray-300">
            <img className="rounded-md" src={splayer.image} alt="" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900">
              {splayer.name}
            </h3>
            <p className="text-sm text-gray-600">Left-Hand-Bat</p>
          </div>
          <div className="h-5 w-5 text-red-500">
            <img
              onClick={() => {
                handelRemove(splayer)
              }}
              src="../../../src/assets/delete.png"
              alt=""
            />
          </div>
        </div>
      ))}
      <button
        onClick={() => {
          setToggle(true)
        }}
        className={`mt-5 rounded-2xl border-1 border-gray-100 bg-[#E7FE29] px-[10px] py-1 text-[16px] font-semibold`}
      >
        Available
      </button>
    </div>
  )
}

export default SelectedPlayer
