import background2 from '../assets/img/Learnbadge.png'
import anglepng from '../assets/img/angle.png';
import HotelsNgLogo from '../assets/img/h.webp';
import rightArrow from '../assets/img/rightArrow.png';
import Certgo from '../assets/img/cergo.webp'
import favicon from '../assets/img/favicon.webp'
import ix from '../assets/img/ix.svg'




const Product = () => {
  return (
    <section>
      <div className="relative min-h-[35vh] w-full bg-[#00AFFF]">
        {/* Overlay image at right bottom, reduced width */}
        <img
          src={background2}
          alt="background overlay"
          className="absolute -right-10 bottom-0 w-325 h-auto object-contain pointer-events-none z-0"
      />
      <div className='md:px-35 px-6 pt-10 '>
              <div className="inline-flex items-center bg-white px-4 py-2 rounded-full mb-25 font-light ">
            <span className="text-sm md:text-sm">HNG</span>
            <img src={anglepng} alt="HNG Internship" className="h-1.5 w-2 mx-2" />
            <span className="font-light text-sm md:text-sm">Products</span>
          </div>
          <div className='text-left text-white md:max-w-[570px] '>
            <h1 className='md:text-7xl text-5xl font-bold'>Welcome to HNG Products! 👋</h1>
           
          </div>
           <p className='font-light text-white pb-5 text-sm md:text-base'>The place to discover all tech products launched with HNG! Take a tour</p>
      </div>
      </div>

      {/*  section again */}
      <section className='max-w-8xl mx-auto mt-5 md:mt-10 px-6 md:px-35'>
     <div className='mb-4'>
        <h1
  className='text-ssm text-gray-400 font-light'
  style={{ wordSpacing: '0.7em' }}
>
  THE HNG INTERNSHIP DRIVES INNOVATION BY DEVELOPING NEW TECH PRODUCTS
</h1>
     </div>

     <div className='mt-20'>
        <h1 className='text-4xl font-bold mb-4'>Established Products</h1>
        <p className='font-light'>Explore our range of established products, meticulously curated to meet your needs.</p>
        <div>
            <div className='grid grid-cols-1 md:grid-cols-3 gap-6 mt-10 mb-20'>
                {/* Card 1 */}
                <div className='border border-gray-200 rounded-2xl p-5'>
                    <div className='flex flex-row gap-2 mb-1'>
                      <span>
                          <img src={HotelsNgLogo} alt='Hotels.ng' className='w-6 h-6 mt-0.5 ' />
                      </span>
                        <h1 className='text-xl font-semibold'>Hotels.ng</h1>
                    </div>
                    <p className='mb-5 font-light'>Online travel agency specialising in hotel bookings within Nigeria.</p>
                    <div className='flex flex-row gap-1'>
                        <h1 className='text-[#00AFFF] text-ssm font-semibold'>View</h1>
                        <span>
                            <img
                               src={rightArrow}
                         alt="angle"
                     className="h-5 w-4 inline-block ml-1"
                style={{ filter: 'invert(41%) sepia(100%) saturate(7470%) hue-rotate(176deg) brightness(101%) contrast(101%)' }}/>
                        </span>
                    </div>
                </div>

                {/* Card 2 */}
                 <div className='border border-gray-200 rounded-2xl p-5'>
                    <div className='flex flex-row gap-2 mb-1'>
                      <span>
                          <img src={Certgo} alt='Certgo' className='w-6 h-6 mt-0.5 ' />
                      </span>
                        <h1 className='text-xl font-semibold'>CertGo</h1>
                    </div>
                    <p className='mb-5 font-light'>Create any type of certificate using our free online certificate maker.</p>
                    <div className='flex flex-row gap-1'>
                        <h1 className='text-[#00AFFF] text-ssm font-semibold'>View</h1>
                        <span>
                            <img
                              src={rightArrow}
                                alt="angle"
                              className="h-5 w-4 inline-block ml-1"
                          style={{ filter: 'invert(41%) sepia(100%) saturate(7470%) hue-rotate(176deg) brightness(101%) contrast(101%)' }}/>
                        </span>
                    </div>
                </div>
                    {/* Card 3 */}
                     <div className='border border-gray-200 rounded-2xl p-5'>
                    <div className='flex flex-row gap-2 mb-1'>
                      <span>
                          <img src={HotelsNgLogo} alt='Hotels.ng' className='w-6 h-6 mt-0.5 ' />
                      </span>
                        <h1 className='text-xl font-semibold'>Hotels.ng | Corporate</h1>
                    </div>
                    <p className='mb-5 font-light'>Begin organizing business travel efficiently for your entire company.</p>
                    <div className='flex flex-row gap-1'>
                        <h1 className='text-[#00AFFF] text-ssm font-semibold'>View</h1>
                        <span>
                            <img
                                  src={rightArrow}
                                       alt="angle"
                                       className="h-5 w-4 inline-block ml-1"
                             style={{ filter: 'invert(41%) sepia(100%) saturate(7470%) hue-rotate(176deg) brightness(101%) contrast(101%)' }}
                                  />
                        </span>
                    </div>
                </div>
                {/* More cards can be added similarly */}
                 <div className='border border-gray-200 rounded-2xl p-5'>
                    <div className='flex flex-row gap-2 mb-1'>
                      <span>
                          <img src={favicon} alt='Hotels.ng' className='w-6 h-6 mt-0.5 ' />
                      </span>
                        <h1 className='text-xl font-semibold'>HNG Premium</h1>
                    </div>
                    <p className='mb-5 font-light'>Broaden your opportunities and connections with HNG Network.</p>
                    <div className='flex flex-row gap-1'>
                        <h1 className='text-[#00AFFF] text-ssm font-semibold'>View</h1>
                        <span>
                            <img
                                  src={rightArrow}
                                       alt="angle"
                                       className="h-5 w-4 inline-block ml-1"
                             style={{ filter: 'invert(41%) sepia(100%) saturate(7470%) hue-rotate(176deg) brightness(101%) contrast(101%)' }}
                                  />
                        </span>
                    </div>
                </div>
                {/* Card 5 */}
                 <div className='border border-gray-200 rounded-2xl p-5'>
                    <div className='flex flex-row gap-2 mb-1'>
                      <span>
                          <img src={favicon} alt='Hotels.ng' className='w-6 h-6 mt-0.5 ' />
                      </span>
                        <h1 className='text-xl font-semibold'>HNG Learn</h1>
                    </div>
                    <p className='mb-5 font-light'>Expert-led technology courses tailored specifically for growth and success.</p>
                    <div className='flex flex-row gap-1'>
                        <h1 className='text-[#00AFFF] text-ssm font-semibold'>View</h1>
                        <span>
                            <img
                                  src={rightArrow}
                                       alt="angle"
                                       className="h-5 w-4 inline-block ml-1"
                             style={{ filter: 'invert(41%) sepia(100%) saturate(7470%) hue-rotate(176deg) brightness(101%) contrast(101%)' }}
                                  />
                        </span>
                    </div>
                </div>
                {/* Card 6 */}
                 <div className='border border-gray-200 rounded-2xl p-5'>
                    <div className='flex flex-row gap-2 mb-1'>
                      <span>
                          <img src={favicon} alt='Hotels.ng' className='w-6 h-6 mt-0.5 ' />
                      </span>
                        <h1 className='text-xl font-semibold'>HNG Internship</h1>
                    </div>
                    <p className='mb-5 font-light'>Challenge your skills by participating in the HNG Internship program.</p>
                    <div className='flex flex-row gap-1'>
                        <h1 className='text-[#00AFFF] text-ssm font-semibold'>View</h1>
                        <span>
                            <img
                                  src={rightArrow}
                                       alt="angle"
                                       className="h-5 w-4 inline-block ml-1"
                             style={{ filter: 'invert(41%) sepia(100%) saturate(7470%) hue-rotate(176deg) brightness(101%) contrast(101%)' }}
                                  />
                        </span>
                    </div>
                </div>
            </div>
        </div>
     </div>
     <hr className='my-8 border-gray-200' />
      </section>

      {/*section for  */}
      <section className='max-w-8xl mx-auto mt-10 md:mt-15 px-6 md:px-35'>
       <div className='md:max-w-4xl'>
        <h1 className='text-4xl font-bold mb-4'>Product Experiments</h1>
        <p className='font-light'>Despite showing great promise and innovation, some projects developed during the HNG internship did not reach their full potential post-program.</p>
       </div>

       {/* cards */}
         <div className='grid grid-cols-1 md:grid-cols-3 gap-6 mt-10 mb-20'>
            <div className='border border-gray-200 rounded-2xl px-5 pt-5 pb-10'>
              <div className='flex flex-row gap-2 '>
                 <span>
                    <img src={ix} alt='Hotels.ng' className='w-6 h-6 mt-0.5 ' />
                 </span>
                 <h1 className='text-xl font-semibold mb-3'>Mentor Me</h1>
              </div>
              <p className='font-light'>Streamlined communication with interns simplified for mentors.</p>
            </div>
            {/* Card 2 */}
             <div className='border border-gray-200 rounded-2xl px-5 pt-5 pb-10'>
              <div className='flex flex-row gap-2 '>
                 <span>
                    <img src={ix} alt='Hotels.ng' className='w-6 h-6 mt-0.5 ' />
                 </span>
                 <h1 className='text-xl font-semibold mb-3'>FreeLunch App</h1>
              </div>
              <p className='font-light '>Providing lunch gifts to organizational team members Onclick.</p>
            </div>
            {/* Card 3 */}
             <div className='border border-gray-200 rounded-2xl px-5 pt-5 pb-10'>
              <div className='flex flex-row gap-2 '>
                 <span>
                    <img src={ix} alt='Hotels.ng' className='w-6 h-6 mt-0.5 ' />
                 </span>
                 <h1 className='text-xl font-semibold mb-3'>ZuriChat</h1>
              </div>
              <p className='font-light'>Effortless communication platform for efficient team collaboration</p>
            </div>
            {/* Card 4 */}
             <div className='border border-gray-200 rounded-2xl px-5 pt-5 pb-10'>
              <div className='flex flex-row gap-2 '>
                 <span>
                    <img src={ix} alt='Hotels.ng' className='w-6 h-6 mt-0.5 ' />
                 </span>
                 <h1 className='text-xl font-semibold mb-3'>LoveMeApp</h1>
              </div>
              <p className='font-light'>Helping you find love, one swipe closer to unforgettable, awesome dates!</p>
            </div>
            {/* Card 5 */}
             <div className='border border-gray-200 rounded-2xl px-5 pt-5 pb-10'>
              <div className='flex flex-row gap-2 '>
                 <span>
                    <img src={ix} alt='Hotels.ng' className='w-6 h-6 mt-0.5 ' />
                 </span>
                 <h1 className='text-xl font-semibold mb-3'>Telex</h1>
              </div>
              <p className='font-light'>Revolutionizing messaging: lightning-fast communication for all.</p>
            </div>
            {/* Card 6 */}
             <div className='border border-gray-200 rounded-2xl px-5 pt-5 pb-10'>
              <div className='flex flex-row gap-2 '>
                 <span>
                    <img src={ix} alt='Hotels.ng' className='w-6 h-6 mt-0.5 ' />
                 </span>
                 <h1 className='text-xl font-semibold mb-3'>Hotels.africa</h1>
              </div>
              <p className='ffont-light'>Unlocking wanderlust: seamless booking for African adventures!</p>
            </div>
            {/* card 7 */}
             <div className='border border-gray-200 rounded-2xl px-5 pt-5 pb-10'>
              <div className='flex flex-row gap-2 '>
                 <span>
                    <img src={ix} alt='Hotels.ng' className='w-6 h-6 mt-0.5 ' />
                 </span>
                 <h1 className='text-xl font-semibold mb-3'>Fly.africa</h1>
              </div>
              <p className='font-light'>Your ticket to African skies: affordable flights, endless horizons await!</p>
            </div>
            {/* card 8 */}
             <div className='border border-gray-200 rounded-2xl px-5 pt-5 pb-10'>
              <div className='flex flex-row gap-2 '>
                 <span>
                    <img src={ix} alt='Hotels.ng' className='w-6 h-6 mt-0.5 ' />
                 </span>
                 <h1 className='text-xl font-semibold mb-3'>Spots.ng</h1>
              </div>
              <p className='font-light'>Discover Nigeria's gems: Spots.ng - your guide to local treasures!</p>
            </div>
            {/* card 9 */}
             <div className='border border-gray-200 rounded-2xl px-5 pt-5 pb-10'>
              <div className='flex flex-row gap-2 '>
                 <span>
                    <img src={ix} alt='Hotels.ng' className='w-6 h-6 mt-0.5 ' />
                 </span>
                 <h1 className='text-xl font-semibold mb-3'>Factory</h1>
              </div>
              <p className='font-light'>Ensuring smooth production for a world of unmatched innovation and efficiency.</p>
            </div>
            {/* card 10 */}
             <div className='border border-gray-200 rounded-2xl px-5 pt-5 pb-10'>
              <div className='flex flex-row gap-2 '>
                 <span>
                    <img src={ix} alt='Hotels.ng' className='w-6 h-6 mt-0.5 ' />
                 </span>
                 <h1 className='text-xl font-semibold mb-3'>StreetRates</h1>
              </div>
              <p className='font-light'>Your go-to source for accurate, real-time currency exchange and rates.</p>
            </div>
         </div>
          {/* Card 1 */}
      </section>
    </section>
  )
}

export default Product