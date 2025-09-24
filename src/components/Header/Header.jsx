import React from 'react'
import naveImge from '../../../src/assets/logo.png'
import dollarImge from '../../../src/assets/dollar.png'

const Header = ({ blance }) => {
  return (
    <>
      <section className="navbar bg-base-100 mx-auto max-w-[1200px]">
        <div className="flex-1">
          <img src={naveImge} alt="" />
        </div>
        <div className="flex-none">
          <div className="flex gap-7">
            <ul className="flex gap-7 py-1 font-[400]">
              <li>Home</li>
              <li>Fixture</li>
              <li>Teams</li>
              <li>Schedules</li>
            </ul>

            <div className="flex gap-1 rounded-sm px-2 py-1 font-bold shadow-sm">
              <span>{blance}</span>
              <span>Coin</span>
              <div className="flex flex-col justify-center">
                <img className="h-4 w-4" src={dollarImge} alt="" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-3 max-w-[1200px] rounded-2xl bg-black bg-[url('../../../src/assets/bg-shadow.png')] py-13">
        <div className="flex justify-center text-center">
          <div>
            <img
              className="mx-auto w-[300px]"
              src="../../../src/assets/banner-main.png"
              alt=""
            />
            <h1 className="text-[40px] font-bold text-white">
              Assemble Your Ultimate Dream 11 Cricket Team
            </h1>
            <p className="text-[24px] font-medium text-[#fff]">
              Beyond Boundaries Beyond Limits
            </p>
            <button class="mt-3 rounded-lg bg-[#E7FE29] px-4 py-2 font-semibold text-black shadow-md outline outline-offset-4 outline-[#E7FE29] hover:bg-lime-500 focus:ring-2 focus:ring-lime-600 focus:ring-offset-2 focus:outline-none">
              Claim Free Credit
            </button>
          </div>
        </div>
      </section>
    </>
  )
}

export default Header
