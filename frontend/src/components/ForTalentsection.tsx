import kickstartcareer from '../assets/img/kickstartCareer.svg';
import jumpingdown from '../assets/img/jumpingdown.svg';
import flashHNGicon from '../assets/img/flashHNGicon.svg';
import hndtorightarrow from '../assets/img/hndtorightarrow.svg';
import React, { useState } from 'react';
import adlWhite from '../assets/img/adlWhite.svg';
import networkWhite from '../assets/img/networkWhite.svg';
import internWhite from '../assets/img/internWhite.svg';
import hireWhite from '../assets/img/hireWhite.svg';
import anglepng from '../assets/img/angle.png';
import HNGinternship from '../assets/img/HNGintership.webp';
import { Link } from 'react-router-dom';
import arrowround from '../assets/img/arrowround.svg';
import HNGlearn from '../assets/img/HNGlearn.png';
import HNGnetwork from '../assets/img/HNGnetwork.png';
import HNGproduct from '../assets/img/HNGproduct.png';
import HNGhiring from '../assets/img/HNGhiring.png';
import leftArrow from '../assets/img/leftArrow.png';
import rightArrow from '../assets/img/rightArrow.png';
import acceleratorOng from '../assets/img/accelerator.png';
import acceleratorthree from '../assets/img/acceleratorthree.png';
import background1 from '../assets/img/background1.svg';
import downarrow from '../assets/img/downarrow.png';
import testimonialOne from '../assets/img/abdulmujeeb.jpg';
import testimonialTwo from '../assets/img/henry.jpg';
import bottomBgImage from '../assets/img/rev-bg.png';

const hireSteps = [
  {
    key: 'internship',
    bg: '#74E9DB',
    label: 'Internship',
    title: <>Looking to Test and Amplify <br className="hidden md:block" />Your Skill?</>,
    desc: (
      <>
        We offer a transformative 2-month internship, where we amplify<br className="hidden md:block" />
        skills, cultivate networks, and immerse participants in real projects.<br className="hidden md:block" />
        Tailored for those with prior knowledge, it's a hands-on journey to<br className="hidden md:block" />
        practical expertise.
      </>
    ),
    btn: 'Visit HNG Internship',
    img: HNGinternship,
    link: '/internship',
  },
  {
    key: 'learn',
    bg: '#F2FAFC',
    label: 'Learn',
    title: <>Interested in Live Tech Courses <br className="hidden md:block" />Led by Experts?</>,
    desc: (
      <>
        Unlock your potential with our dynamic live courses led by experts <br className="hidden md:block" />
        in the field of technology. Dive into advanced topics and accelerate <br className="hidden md:block" />
        your career journey with us.
      </>
    ),
    btn: 'Visit HNG Learn',
    img: HNGlearn,
    link: '/internship',
  },
  {
    key: 'network',
    bg: '#BAE3F4',
    label: 'HNG Network',
    title: <>Looking to expand and grow<br className="hidden md:block" />your network?</>,
    desc: (
      <>
        Connect with industry mentors and like-minded professionals to <br className="hidden md:block" />
        elevate your career trajectory. Join a network of seasoned experts<br className="hidden md:block" />
        and peers who share your passion and drive for success.
      </>
    ),
    btn: 'Visit HNG Network',
    img: HNGnetwork,
    link: '/internship',
  },
  {
    key: 'products',
    bg: '#BAF4E6',
    label: 'HNG Products',
    title: <>What Innovations Await?<br className="hidden md:block" />Explore HNG Products!</>,
    desc: (
      <>
        HNG Products are a curated collection of software creations<br className="hidden md:block" />
        endorsed by HNG Tech. Ranging from software applications to<br className="hidden md:block" />
        digital solutions, each product represents a culmination of <br className="hidden md:block" />
        innovative ideas and collaborative efforts.
      </>
    ),
    btn: 'Visit HNG Products',
    img: HNGproduct,
    link: '/internship',
  },
  {
    key: 'hiring',
    bg: '#F9E0F3',
    label: 'HNG Hiring Talents',
    title: <>Ready Find and Hire Elite<br className="hidden md:block" />Freelance Talents?</>,
    desc: (
      <>
        Embrace a new era of talent acquisition with our cutting-edge <br className="hidden md:block" />
        platform. Join us and experience a smarter way to recruit, engage,<br className="hidden md:block" />
        and retain top-tier professionals for your company's success.
      </>
    ),
    btn: 'Coming soon',
    img: HNGhiring,
    link: '/internship',
  },
];


const ForTalentSection = () => {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [acceleratorIdx, setAcceleratorIdx] = useState(0);
  const [accelDirection, setAccelDirection] = useState<'left' | 'right' | null>(null);
  const [accelAnimating, setAccelAnimating] = useState(false);
  const [accelPrevIdx] = useState(0);

  const handleNext = () => {
    setAccelDirection('right');
    setAccelAnimating(true);
    setTimeout(() => {
      setAcceleratorIdx((prev) => Math.min(prev + 1, acceleratorCards.length - 1));
      setAccelAnimating(false);
    }, 350);
  };

  const handlePrev = () => {
    setAccelDirection('left');
    setAccelAnimating(true);
    setTimeout(() => {
      setAcceleratorIdx((prev) => Math.max(prev - 1, 0));
      setAccelAnimating(false);
    }, 350);
  };

  return (
    <section className='w-full py-16 px-2 md:px-0'>
      {/*For talent no limit */}
      <div className='max-w-8xl mx-auto mt-20 md:mt-40 px-4 sm:px-4 lg:px-26 text-center'>
        <h1 className='text-5xl font-bold mb-3'>No Limit, No Boundaries</h1>
        <div className='flex flex-row items-center justify-center gap-4'>
          <img src={hndtorightarrow} alt='' className='h-12 w-12' />
          <p className='text-5xl text-[#00AFFF] font-bold'>Our Solutions</p>
          <img src={flashHNGicon} alt='' className='h-12 w-12 ' />
        </div>
      </div>
      {/* Hire Steps Section */}
  <div className="w-full flex justify-center  mt-8">
        {/* Desktop: normal flex row */}
        <div className='hidden md:flex space-x-20 text-gray-800 font-light text-center items-center font-sans '>
          <button className={`flex items-center space-x-2 hover:bg-[#F1F5F9] py-2 px-4 rounded-full focus:outline-none text-xs md:text-sm lg:text-base ${selectedIdx === 0 ? 'bg-[#282828] text-white' : ''}`} onClick={() => setSelectedIdx(0)}>
            <img src={internWhite} alt="HNG Internship" className='h-5 w-5 filter grayscale brightness-50' />
            <span className={`text-gray-800 hover:text-white ${selectedIdx === 0 ? 'text-white' : ''}`}>HNG Internship</span>
          </button>
          <button className={`flex items-center space-x-2 hover:bg-[#F1F5F9] py-2 px-4 rounded-full focus:outline-none text-xs md:text-sm lg:text-base ${selectedIdx === 1 ? 'bg-[#282828] text-white' : ''}`} onClick={() => setSelectedIdx(1)}>
            <img src={adlWhite} alt="HNG Learn" className='h-5 w-5 filter grayscale brightness-50' />
            <span className={`text-gray-800 hover:text-white ${selectedIdx === 1 ? 'text-white' : ''}`}>HNG Learn</span>
          </button>
          <button className={`flex items-center space-x-2 hover:bg-[#F1F5F9] py-2 px-4 rounded-full focus:outline-none text-xs md:text-sm lg:text-base ${selectedIdx === 2 ? 'bg-[#282828] text-white' : ''}`} onClick={() => setSelectedIdx(2)}>
            <img src={networkWhite} alt="HNG Network" className='h-5 w-5 filter grayscale brightness-50' />
            <span className={`text-gray-800 hover:text-white ${selectedIdx === 2 ? 'text-white' : ''}`}>HNG Network</span>
          </button>
          <button className={`flex items-center space-x-2 hover:bg-[#F1F5F9] py-2 px-4 rounded-full focus:outline-none text-xs md:text-sm lg:text-base ${selectedIdx === 3 ? 'bg-[#282828] text-white' : ''}`} onClick={() => setSelectedIdx(3)}>
            <img src={adlWhite} alt="HNG Products" className='h-5 w-5 filter grayscale brightness-50' />
            <span className={`text-gray-800 hover:text-white ${selectedIdx === 3 ? 'text-white' : ''}`}>HNG Products</span>
          </button>
          <button className={`flex items-center space-x-2 hover:bg-[#F1F5F9] py-2 px-4 rounded-full focus:outline-none text-xs md:text-sm lg:text-base ${selectedIdx === 4 ? 'bg-[#282828] text-white' : ''}`} onClick={() => setSelectedIdx(4)}>
            <img src={hireWhite} alt="HNG Hiring" className='h-5 w-5 filter grayscale brightness-50' />
            <span className={`text-gray-800 hover:text-white ${selectedIdx === 4 ? 'text-white' : ''}`}>HNG Hiring</span>
          </button>
        </div>
        {/* Mobile: horizontal scroll, hide scrollbar */}
        <div className="md:hidden w-full overflow-x-auto" style={{ WebkitOverflowScrolling: 'touch', scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
          <div className="flex flex-row space-x-3 px-2 min-w-max" style={{ scrollbarWidth: 'none' }}>
            <button className={`flex items-center space-x-2 hover:bg-[#F1F5F9] py-3 px-5 rounded-full focus:outline-none text-sm ${selectedIdx === 0 ? 'bg-[#282828] text-white' : ''}`} onClick={() => setSelectedIdx(0)}>
              <img src={internWhite} alt="HNG Internship" className='h-5 w-5 filter grayscale brightness-50' />
              <span className={`text-gray-800 hover:text-white ${selectedIdx === 0 ? 'text-white' : ''}`}>HNG Internship</span>
            </button>
            <button className={`flex items-center space-x-2 hover:bg-[#F1F5F9] py-3 px-5 rounded-full focus:outline-none text-sm ${selectedIdx === 1 ? 'bg-[#282828] text-white' : ''}`} onClick={() => setSelectedIdx(1)}>
              <img src={adlWhite} alt="HNG Learn" className='h-5 w-5 filter grayscale brightness-50' />
              <span className={`text-gray-800 hover:text-white ${selectedIdx === 1 ? 'text-white' : ''}`}>HNG Learn</span>
            </button>
            <button className={`flex items-center space-x-2 hover:bg-[#F1F5F9] py-3 px-5 rounded-full focus:outline-none text-sm ${selectedIdx === 2 ? 'bg-[#282828] text-white' : ''}`} onClick={() => setSelectedIdx(2)}>
              <img src={networkWhite} alt="HNG Network" className='h-5 w-5 filter grayscale brightness-50' />
              <span className={`text-gray-800 hover:text-white ${selectedIdx === 2 ? 'text-white' : ''}`}>HNG Network</span>
            </button>
            <button className={`flex items-center space-x-2 hover:bg-[#F1F5F9] py-3 px-5 rounded-full focus:outline-none text-sm ${selectedIdx === 3 ? 'bg-[#282828] text-white' : ''}`} onClick={() => setSelectedIdx(3)}>
              <img src={adlWhite} alt="HNG Products" className='h-5 w-5 filter grayscale brightness-50' />
              <span className={`text-gray-800 hover:text-white ${selectedIdx === 3 ? 'text-white' : ''}`}>HNG Products</span>
            </button>
            <button className={`flex items-center space-x-2 hover:bg-[#F1F5F9] py-3 px-5 rounded-full focus:outline-none text-sm ${selectedIdx === 4 ? 'bg-[#282828] text-white' : ''}`} onClick={() => setSelectedIdx(4)}>
              <img src={hireWhite} alt="HNG Hiring" className='h-5 w-5 filter grayscale brightness-50' />
              <span className={`text-gray-800 hover:text-white ${selectedIdx === 4 ? 'text-white' : ''}`}>HNG Hiring</span>
            </button>
          </div>
          <style>{`
            .md\\:hidden::-webkit-scrollbar { display: none; }
            .md\\:hidden { -ms-overflow-style: none; scrollbar-width: none; }
          `}</style>
        </div>
      </div>

      {/* Layered card display for selectedIdx */}
      <div className="w-full flex justify-center relative" style={{ minHeight: 520, marginTop: 80 }}>
        <div className="w-full max-w-[450px] sm:max-w-3xl md:max-w-screen-2xl ssm:max-w-screen-3xl px-2 sm:px-4 py-4 relative" style={{ minHeight: 520 }}>
          {[...hireSteps.slice(Math.max(0, selectedIdx - 2), selectedIdx + 1)].map((step, idx, arr) => {
            // The last in the array (highest idx) is the selected/topmost card
            const isTop = idx === arr.length - 1;
            // Reduce width for lower cards
            const widthPercent = 100 - (arr.length - idx - 1) * 4; // e.g. 100%, 96%, 92%, ...
            return (
              <div
                key={step.key}
                className="absolute left-0 right-0 mx-auto transition-all duration-300"
                style={{
                  zIndex: idx + 1,
                  marginTop: `-${(arr.length - idx - 1) * 20}px`, // 20px step margin
                  opacity: isTop ? 1 : 0.7,
                  pointerEvents: isTop ? 'auto' : 'none',
                  width: `${widthPercent}%`,
                  maxWidth: '1280px',
                  left: '50%',
                  transform: `translateX(-50%)`,
                }}
              >
                <div className={`rounded-lg`} style={{ background: step.bg }}>
                  <div className="flex flex-col md:flex-row items-center gap-6 md:gap-10 max-w-screen-xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 py-8">
                    {/* Left: Text content */}
                    <div className="flex-1 flex flex-col items-start justify-start text-left mt-6 md:mt-0">
                      <div className="inline-flex items-center bg-white px-4 py-1 rounded-full mb-4 font-semibold text-gray-700">
                        HNG
                        <img src={anglepng} alt="HNG Internship" className="h-2 w-2 mx-1" />
                        <span className="text-xs">{step.label}</span>
                      </div>
                      <h2 className="text-3xl sm:text-3xl md:text-5xl font-bold mb-4 leading-snug">
                        {step.title}
                      </h2>
                      <p className="mb-6 text-base sm:text-lg md:text-xl text-gray-700 font-light leading-relaxed">
                        {step.desc}
                      </p>
                      <div className="bg-white rounded-full w-fit px-4 py-2 flex items-center">
                        <Link to={step.link} className="flex items-center space-x-2">
                          <span className="font-light text-gray-700">{step.btn}</span>
                          <img src={arrowround} alt="Arrow" className="inline-block h-4 w-4 ml-4" />
                        </Link>
                      </div>
                    </div>

                    {/* Right: Image */}
                    <div className="flex-shrink-0 w-full md:w-auto flex justify-center">
                      <img
                        src={step.img}
                        alt={step.label}
                        className="w-full max-w-xs sm:max-w-sm md:max-w-md h-auto rounded-lg"
                      />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
        
        {/* continuous talent section */}
     {/* Parent flex/grid container */}
  <div className="flex flex-col md:flex-row items-center max-w-8xl mx-auto sm:mt-50 px-4 sm:px-2 lg:px-20 text-center mt-24 lg:mt-30">
       {/* First section (will appear above on mobile, left on desktop) */}
       <div className="order-1 md:order-1">
         {/* Something else */}
       </div>

       {/* Integrate Job-Ready Talent section (moves below on mobile, right on desktop) */}
       <div className="w-full flex justify-center mt-45 md:mt-55 mb-10 md:my-20 px-6 lg:-mt-5 lg:px-12 order-2 md:order-2">
         <div>
           <h2 className='text-3xl md:text-3xl font-bold mb-3'>
             Integrate Job-Ready Talent with Unique Skills into Your
             <br className="hidden md:block" />
             Business with Ease
           </h2>
           <p className='text-ssm text-gray-700'>
             Stop searching for the right fit. We empower businesses like yours by providing direct access to a
             <br className="hidden md:block" />
             uniquely nurtured talent pool of job-ready professionals. Each individual is equipped through our
             <br className="hidden md:block" />
             meticulous development process with the essential skills and expertise to immediately contribute to
             <br className="hidden md:block" />
             your business or product needs helping you achieve your goals faster.
           </p>
         </div>
       </div>
     </div>

     {/* for the accelerator section*/}



     {/* Accelerator section heading and nav */}
    <div className="flex flex-col md:flex-row items-center justify-between max-w-[85%] mx-auto mt-12 gap-4 md:gap-0">
      <div className="flex flex-col items-center md:items-start w-full md:w-auto text-center md:text-left">
        <h2 className="text-3xl md:text-3xl font-bold mb-2">More than an accelerator</h2>
        <p className="text-gray-700">Upskill yourself in many ways - Internship, Webinars, Virtual networking & more</p>
      </div>
      <div className="flex items-center gap-3 w-full md:w-auto justify-center md:justify-end mt-4 md:mt-0">
        <button
          aria-label="Previous"
          onClick={handlePrev}
          className={`w-15 h-15 rounded-full border border-black flex items-center justify-center transition group ${acceleratorIdx === 0 ? 'opacity-50 cursor-not-allowed' : 'hover:bg-black'}`}
          disabled={acceleratorIdx === 0}
        >
          <img
            src={leftArrow}
            alt="Left"
            className="w-5 h-5 hover:scale-110 transition group-hover:invert group-hover:brightness-200"
          />
        </button>
        <button
          aria-label="Next"
          onClick={handleNext}
          className={`w-15 h-15 rounded-full border border-black flex items-center justify-center transition group ${acceleratorIdx >= acceleratorCards.length - 1 ? 'opacity-50 cursor-not-allowed' : 'hover:bg-black'}`}
          disabled={acceleratorIdx >= acceleratorCards.length - 1}
        >
          <img
            src={rightArrow}
            alt="Right"
            className="w-5 h-5 hover:scale-110 transition group-hover:invert group-hover:brightness-200"
          />
        </button>
      </div>
    </div>

     {/* One wide card, unique display per card, card is full width */}
     <div className="max-w-[85%] mx-auto flex justify-center mt-16" style={{ position: 'relative', minHeight: '420px' }}>
       {(() => {
         const card = acceleratorCards[acceleratorIdx];
         const prevCard = acceleratorCards[accelPrevIdx];
         return (
           <>
             {/* Outgoing card (slide out) */}
             {accelAnimating && (
               <div className={`w-full md:max-w-screen-2xl rounded-xl flex flex-col md:flex-row absolute top-0 left-0 overflow-visible py-7 px-2 sm:px-6 mx-auto testimonial-slide-card ${accelDirection === 'right' ? 'slide-out-left' : 'slide-out-right'}`}
                 style={{ background: prevCard.key === 'video-courses' ? '#74E9DB' : '#BAE3F4', maxWidth: '100vw', marginLeft: 0, marginRight: 0, zIndex: 1, transition: 'transform 0.35s, opacity 0.35s' }}>
                 {/* Badge at top right of card */}
                 <span className="absolute -top-7 -right-0 bg-[#01567D] text-white px-4 py-2.5 rounded-full text-sm z-30">
                   {prevCard.badge}
                 </span>
                 {/* Left: Content */}
                <div className="w-[92%] sm:w-[95%] md:flex-1 p-4 sm:p-3 flex flex-col justify-between rounded-xl md:rounded-l-xl md:rounded-r-none mx-auto">
                       <div>
                   <h2 className="text-2xl md:text-4xl font-bold mb-3 flex flex-col items-start text-left">
                   <span className="block mb-1">{prevCard.title1}</span>
                  <span className="block">{prevCard.title2}</span>
                   </h2>
                 <p className="text-gray-700 mb-6 flex flex-col items-start text-left">
                 <span className="block mb-1">{prevCard.desc1}</span>
                     <span className="block">{prevCard.desc2}</span>
                    </p>
                <Link to="/hire" className="block mb-18 md:mb-0">
               <div className="bg-black rounded-full w-fit px-4 py-2 flex items-center">
                 <span className="text-white font-lighter">{prevCard.cta}</span>
                 <img
                 src={rightArrow}
                   alt="Arrow"
              className="inline-block h-4 w-4 ml-4 invert brightness-200"
              />
           </div>
          </Link>
          </div>
        </div>

                 {/* Right: Image overlays, no background */}
                 <div className="flex-1 relative overflow-visible min-h-[320px] flex items-center justify-center bg-transparent">
                   {/* Decorative SVG at top left beside image */}
                   <img
                     src={jumpingdown}
                     alt="Decorative"
                     className="absolute left-[30px] top-[-60px] w-40 h-35 z-20"
                     style={{ pointerEvents: 'none' }}
                   />
                   {/* Kickstart Career SVG at left bottom beside image */}
                   <img
                     src={kickstartcareer}
                     alt="Kickstart Career"
                     className="absolute left-0 bottom-[-95px] w-98 h-48 z-20"
                     style={{ pointerEvents: 'none' }}
                   />
                   <img
                     src={prevCard.img}
                     alt={prevCard.alt}
                     className="object-cover rounded-xl "
                     style={{
                       position: "absolute",
                       top: "63%",
                       left: "60%",
                       transform: "translate(-50%, -60%)",
                       height: "410px",
                       width: "300px",
                       zIndex: 10,
                     }}
                   />
                 </div>
               </div>
             )}
             {/* Incoming card (slide in) */}
             {['video-courses', 'webinars'].includes(card.key) && (
               <div className={`w-full md:max-w-screen-2xl rounded-xl flex flex-col md:flex-row relative overflow-visible py-7 px-2 sm:px-6 mx-auto testimonial-slide-card${accelAnimating ? (accelDirection === 'right' ? ' slide-in-right' : ' slide-in-left') : ''}`}
                 style={{
                   background: card.key === 'video-courses' ? '#74E9DB' : '#BAE3F4',
                   maxWidth: '100vw',
                   marginLeft: 0,
                   marginRight: 0,
                   zIndex: 2,
                   transition: 'transform 0.35s, opacity 0.35s',
                   transform: accelAnimating ? (accelDirection === 'right' ? 'translateX(100%)' : 'translateX(-100%)') : 'translateX(0)',
                   opacity: accelAnimating ? 0 : 1
                 }}>
                 {/* Badge at top right of card */}
                 <span className="absolute -top-7 -right-0 bg-[#01567D] text-white px-4 py-2.5 rounded-full text-sm z-30">
                   {card.badge}
                 </span>
                 {/* Left: Content */}
                <div className="w-[92%] sm:w-[95%] md:flex-1 p-4 sm:p-3 flex flex-col justify-between rounded-xl md:rounded-l-xl md:rounded-r-none mx-auto">
                       <div>
                   <h2 className="text-2xl md:text-4xl font-bold mb-3 flex flex-col items-start text-left">
                   <span className="block mb-1">{card.title1}</span>
                  <span className="block">{card.title2}</span>
                   </h2>
                 <p className="text-gray-700 mb-6 flex flex-col items-start text-left">
                 <span className="block mb-1">{card.desc1}</span>
                     <span className="block">{card.desc2}</span>
                    </p>
                <Link to="/hire" className="block mb-18 md:mb-0">
               <div className="bg-black rounded-full w-fit px-4 py-2 flex items-center">
                 <span className="text-white font-lighter">{card.cta}</span>
                 <img
                 src={rightArrow}
                   alt="Arrow"
              className="inline-block h-4 w-4 ml-4 invert brightness-200"
              />
           </div>
          </Link>
          </div>
        </div>

                 {/* Right: Image overlays, no background */}
                 <div className="flex-1 relative overflow-visible min-h-[320px] flex items-center justify-center bg-transparent">
                   {/* Decorative SVG at top left beside image */}
                   <img
                     src={jumpingdown}
                     alt="Decorative"
                     className="absolute left-[30px] top-[-60px] w-40 h-35 z-20"
                     style={{ pointerEvents: 'none' }}
                   />
                   {/* Kickstart Career SVG at left bottom beside image */}
                   <img
                     src={kickstartcareer}
                     alt="Kickstart Career"
                     className="absolute left-0 bottom-[-95px] w-98 h-48 z-20"
                     style={{ pointerEvents: 'none' }}
                   />
                   <img
                     src={card.img}
                     alt={card.alt}
                     className="object-cover rounded-xl "
                     style={{
                       position: "absolute",
                       top: "63%",
                       left: "60%",
                       transform: "translate(-50%, -60%)",
                       height: "410px",
                       width: "300px",
                       zIndex: 10,
                     }}
                   />
                 </div>
               </div>
             )}
           </>
         );
       })()}
     </div>
       
      {/* End accelerator cards */}

      {/* FAQ Section */}
      <div className='mmax-w-[85%] mx-auto mt-40 px-6 sm:px-4 lg:px-26'>
        <div className='flex flex-col md:flex-row justify-between gap-10'>
          {/* Left: Heading, description, button */}
          <div className='md:w-1/2 mb-8 md:mb-0 flex flex-col items-start text-left'>
            <h2 className='text-3xl md:text-4xl font-bold mb-3'>Frequently Asked <br/> Questions</h2>
            <p className='text-ssm text-gray-700 mb-6'>Still have questions that aren't covered? Contact us today<br /> and get the answers you need.</p>
            <Link to="/contact" className="bg-[#01AEFF] text-white text-sm rounded-full px-3 py-3 hover:bg-gray-800 transition">Contact Us 
            <img src={rightArrow} alt="Arrow" className="inline-block h-4 w-4 ml-2 invert brightness-200" />
            </Link>
          </div>
              {/* Accordion Section */}
        <div className="max-w-5xl w-full space-y-4">
          {/* FAQ Item 1 */}
          <details className="bg-[#F2FAFC] rounded-xl p-4 shadow">
            <summary className="font-semibold text-lg cursor-pointer flex items-center justify-between text-left">
              <span className="text-left flex-1 text-ssm font-light ">What is HNG?</span>
              <img src={downarrow} alt="Expand" className="w-5 h-5 ml-4" />
            </summary>
            <p className="mt-2 text-gray-700 text-sm font-light flex items-start text-left">HNG is a company that is on a mission to make people
               much, much better at their technology skills. We search for the very best
               talent across the world, and offer them to participate in our free bootcamp. We also offer advanced courses that last 2-3 weeks And offer specific topics.
                We take the best performers, and place them in jobs with our recruiting partner companies.</p>
          </details>
          {/* FAQ Item 2 */}
          <details className="bg-[#F2FAFC] rounded-xl p-4 shadow">
            <summary className="font-semibold text-lg cursor-pointer flex items-center justify-between text-left">
              <span className="text-left flex-1 text-ssm font-light leading-tight">What is HNG internship?</span>
              <img src={downarrow} alt="Expand" className="w-5 h-5 ml-4" />
            </summary>
            <p className="mt-2 text-gray-700 text-sm font-light flex items-start text-left">HNG Internship is our fast paced, competitive online bootcamp for coders,
               designers and other technical talent.
               It is designed for people who want to rapidly upskill themselves, learn new technologies and build products in a collaborative and fun environment.
               It is not designed for beginners, but for people who have already started learning and want to move 10x faster</p>
          </details>
          {/* FAQ Item 3 */}
          <details className="bg-[#F2FAFC] rounded-xl p-4 shadow">
            <summary className="font-semibold text-lg cursor-pointer flex items-center justify-between text-left">
              <span className="text-left flex-1 text-ssm font-light">Can companies directly recruit talent from the talent pool nurtured by HNG Tech?</span>
              <img src={downarrow} alt="Expand" className="w-5 h-5 ml-4" />
            </summary>
            <p className="mt-2 text-gray-700 text-sm font-light text-left">
              Absolutely! HNG works with advanced and top talent, and can provide talent of all types to companies.<br />
              If you are interested, then please{' '}
              <Link to="/contact" className="text-[#01AEFF] hover:underline">contact us</Link> here.
            </p>
          </details>
          {/* FAQ Item 4 */}
          <details className="bg-[#F2FAFC] rounded-xl p-4 shadow">
            <summary className="font-semibold text-lg cursor-pointer flex items-center justify-between text-left">
              <span className="text-left flex-1 text-ssm font-light">Can individuals from non-technical backgrounds also benefit from HNG Tech's programs?</span>
              <img src={downarrow} alt="Expand" className="w-5 h-5 ml-4" />
            </summary>
            <p className="mt-2 text-gray-700 text-sm font-light text-left">
              Absolutely! HNG Tech's programs are designed to help individuals from all backgrounds, including non-technical, to upskill and transition into tech roles.
            </p>
          </details>
        
        </div>
        </div>
      </div>

      {/* End FAQ Section */}

      {/* Testimonial Section - placed after FAQ and before section end */}
      {/* Testimonial Carousel Section */}
      {(() => {
        const testimonials = [
          {
            img: testimonialOne,
            text: `HNGx has been a transformative experience that\n propelled my growth as a PHP backend engineer.\nWorking on real-world projects alongside a team of 28\n developers using the same stack provided me with\n invaluable exposure to industry best practices and\n standard processes.`,
            name: "Abdulmujeeb",
            label: "Completed",
            link: "HNG Internship"
          },
          {
            img: testimonialTwo,
            text: `The exposure to real-world projects, collaboration with\n talented peers, and guidance from industry experts \nshaped me into a more confident and skilled developer.`,
            name: "Henry",
            label: "Completed",
            link: "HNG Network"
          }
        ];
        const [testimonialIdx, setTestimonialIdx] = React.useState(0);
        const [direction, setDirection] = React.useState<'left' | 'right' | null>(null);
        const [animating, setAnimating] = React.useState(false);
        const [prevIdx, setPrevIdx] = React.useState(0);
        const t = testimonials[testimonialIdx];
        const handlePrev = () => {
          setDirection('left');
          setPrevIdx(testimonialIdx);
          setAnimating(true);
          setTimeout(() => {
            setTestimonialIdx((idx) => (idx === 0 ? testimonials.length - 1 : idx - 1));
            setAnimating(false);
          }, 350);
        };
        const handleNext = () => {
          setDirection('right');
          setPrevIdx(testimonialIdx);
          setAnimating(true);
          setTimeout(() => {
            setTestimonialIdx((idx) => (idx === testimonials.length - 1 ? 0 : idx + 1));
            setAnimating(false);
          }, 350);
        };
        return (
          <div className="w-full flex justify-center items-center pt-46">
            <div className="flex items-center w-full max-w-[95%] flex-row">
              {/* Left Arrow - always side */}
              <button
                onClick={handlePrev}
                className="bg-[#00B2FF] rounded-full w-11 h-10 flex items-center justify-center mr-2 md:mr-6"
                style={{ border: 'none' }}
              >
                <span className="text-white text-xl">&#8592;</span>
              </button>
              {/* Carousel container for animation */}
              <div style={{ position: 'relative', width: '100%', height: '100%' }}>
                {/* Outgoing card (slide out) */}
                {prevIdx !== testimonialIdx && (
                  <div
                    className={`flex flex-col md:flex-row items-center bg-[#1B1F28] rounded-xl shadow-lg w-full absolute top-0 left-0 p-10 md:p-18 overflow-hidden testimonial-slide-card ${direction === 'right' ? 'slide-out-left' : 'slide-out-right'}`}
                    style={{ willChange: 'transform, opacity', transition: 'transform 0.35s, opacity 0.35s', zIndex: 1 }}
                  >
                    {/* Overlay SVG background */}
                    <img src={background1} alt="Background Overlay" className="absolute inset-0 w-full h-full object-cover z-0 pointer-events-none" style={{ opacity: 0.88 }} />
                    {/* Testimonial Image */}
                    <div className="w-full md:w-142 md:h-100 mb-4 md:mb-0 md:mr-2 z-10 flex-shrink-0">
                      <img src={testimonials[prevIdx].img} alt="Testimonial" className="w-full h-100 max-h-64 md:max-h-none object-cover rounded-xl" />
                    </div>
                    {/* Testimonial Content */}
                    <div className="flex flex-col justify-center text-white flex-1 z-10 text-left md:ml-25">
                      <p className="font-semibold text-lg md:text-2xl mb-4 md:mb-6 whitespace-pre-line pb-2 md:pb-4">{testimonials[prevIdx].text}</p>
                      <div className="font-medium text-lg md:text-2xl mb-1 md:mb-2">{testimonials[prevIdx].name}</div>
                      <div className="flex items-center gap-2">
                        <span className="text-[#B0B3B8] text-ssm md:text-ssm font-light">{testimonials[prevIdx].label}</span>
                        <span className="relative inline-block">
                          <a href="#" className="text-[#00B2FF] font-medium text-ssm md:text-ssm" style={{ textDecoration: 'none' }}>{testimonials[prevIdx].link} <span className="ml-1">&#8594;</span></a>
                          <span style={{ position: 'absolute', left: 0, right: 0, bottom: -6, height: '2px', background: '#00B2FF', borderRadius: '1px' }}></span>
                        </span>
                      </div>
                    </div>
                  </div>
                )}
                {/* Incoming card (slide in) */}
                <div
                  className={`flex flex-col md:flex-row items-center bg-[#1B1F28] rounded-xl shadow-lg w-full relative p-10 md:p-18 overflow-hidden testimonial-slide-card${animating ? (direction === 'right' ? ' slide-in-right' : ' slide-in-left') : ''}`}
                  style={{
                    willChange: 'transform, opacity',
                    transition: 'transform 0.35s, opacity 0.35s',
                    zIndex: 2,
                    transform: prevIdx !== testimonialIdx ? (direction === 'right' ? 'translateX(100%)' : 'translateX(-100%)') : 'translateX(0)',
                    opacity: prevIdx !== testimonialIdx ? 0 : 1
                  }}
                >
                  {/* Overlay SVG background */}
                  <img src={background1} alt="Background Overlay" className="absolute inset-0 w-full h-full object-cover z-0 pointer-events-none" style={{ opacity: 0.88 }} />
                  {/* Testimonial Image */}
                  <div className="w-full md:w-142 md:h-100 mb-4 md:mb-0 md:mr-2 z-10 flex-shrink-0">
                    <img src={t.img} alt="Testimonial" className="w-full h-100 max-h-64 md:max-h-none object-cover rounded-xl" />
                  </div>
                  {/* Testimonial Content */}
                  <div className="flex flex-col justify-center text-white flex-1 z-10 text-left md:ml-25">
                    <p className="font-semibold text-lg md:text-2xl mb-4 md:mb-6 whitespace-pre-line pb-2 md:pb-4">{t.text}</p>
                    <div className="font-medium text-lg md:text-2xl mb-1 md:mb-2">{t.name}</div>
                    <div className="flex items-center gap-2">
                      <span className="text-[#B0B3B8] text-ssm md:text-ssm font-light">{t.label}</span>
                      <span className="relative inline-block">
                        <a href="#" className="text-[#00B2FF] font-medium text-ssm md:text-ssm" style={{ textDecoration: 'none' }}>{t.link} <span className="ml-1">&#8594;</span></a>
                        <span style={{ position: 'absolute', left: 0, right: 0, bottom: -6, height: '2px', background: '#00B2FF', borderRadius: '1px' }}></span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              {/* Right Arrow - always side */}
              <button
                onClick={handleNext}
                className="bg-[#00B2FF] rounded-full w-11 h-10 flex items-center justify-center ml-2 md:ml-6"
                style={{ border: 'none' }}
              >
                <span className="text-white text-xl">&#8594;</span>
              </button>
            </div>
          </div>
        );
      })()}
      {/* Cityscape Illustration (placeholder) */}
      {/* Bottom bg image */}
      <div className="relative mt-20">
        <img src={bottomBgImage} alt="Bottom Background" className="w-full h-auto" />
      </div>
    </section>
  )
}

// Accelerator cards data for two-card display
const acceleratorCards = [
  {
    key: 'video-courses',
    title1: 'Start Learning with Expert-Led Video',
    title2: 'Courses',
    desc1: 'Get access to pre-recorded video courses led by industry experts.',
    desc2: 'Learn advanced topics and fast-track your tech career journey with us.',
    cta: 'HNG Learn',
    img: acceleratorOng,
    alt: 'Accelerator',
    badge: 'Unlock Your Tech Potential',
  },
  {
    key: 'webinars',
    title1: 'Expand Your Horizons with HNG',
    title2: 'Network',
    desc1: 'Experience the benefits of HNG Network\'s expansive community.',
    desc2: 'industry leaders to broaden your perspectives and propel your professional growth.',
    cta: 'HNG Network',
    img: acceleratorthree,
    alt: 'Network',
    badge: 'Unlock Your Tech Potential',
  },
];

export default ForTalentSection