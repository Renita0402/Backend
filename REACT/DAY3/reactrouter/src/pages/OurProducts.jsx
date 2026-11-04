

import Cake2 from '../assets/Banner/cake2.jpg'
import Cake3 from '../assets/Banner/cake3.jpg'
import Cake4 from '../assets/Banner/Cake4.webp'

const OurProducts = () => {
  return (
    <>
      <div>

        {/* Images Section */}
        <div className="pt-24">

          <div className="flex flex-wrap mb-5 justify-center items-center gap-20">

            <div>
              <img src={Cake2} className="w-60 shadow-lg p-4" alt="cake2" />
            </div>

            <div>
              <img src={Cake3} className="w-60 shadow-lg p-4" alt="cake3" />
            </div>

            <div>
              <img src={Cake4} className="w-55 shadow-lg p-4" alt="cake4" />
            </div>

          </div>

        </div>

        {/* Our Products Section */}
        <div className="pt-5 px-10">

          <h1 className="text-2xl font-bold text-center mb-4">
            Our Products
          </h1>

          <p className="text-sm text-center text-gray-600 mb-12">
            Discover our delicious range of ice cream treats.
            Every flavour brings a new experience!
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            {/* Signature Cones */}
            <div className="text-center p-5 shadow-md rounded-xl">
              <h2 className="text-lg font-bold mb-3">
                Signature Cones
              </h2>

              <p className="text-sm text-gray-600 leading-6">
                Experience the perfect combination of crunchy
                cones and delicious ice cream. A delightful treat
                for every ice cream lover.
              </p>

              <button className="mt-5 bg-black text-white px-6 py-2 rounded-full">
                Explore More
              </button>
            </div>

            {/* Ice Cream Bars */}
            <div className="text-center p-5 shadow-md rounded-xl">
              <h2 className="text-lg font-bold mb-3">
                Signature Ice Cream Bars
              </h2>

              <p className="text-sm text-gray-600 leading-6">
                Enjoy exciting combinations of creamy ice cream
                and delicious coatings. Every bite brings a
                unique taste experience.
              </p>

              <button className="mt-5 bg-black text-white px-6 py-2 rounded-full">
                Explore More
              </button>
            </div>

            {/* Chocolates */}
            <div className="text-center p-5 shadow-md rounded-xl">
              <h2 className="text-lg font-bold mb-3">
                Delicious Chocolates
              </h2>

              <p className="text-sm text-gray-600 leading-6">
                Explore our delightful range of chocolates
                with exciting flavours, nuts and rich
                chocolate combinations.
              </p>

              <button className="mt-5 bg-black text-white px-6 py-2 rounded-full">
                Explore More
              </button>
            </div>

          </div>

        </div>

      </div>
    </>
  )
}

export default OurProducts

