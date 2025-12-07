import splashOne from '../assets/img/splash_one.svg';
import splashTwo from '../assets/img/splash_two.svg';
import ForTalentSection from '../components/ForTalentsection';

import React from 'react';
import ForClientSection from '../components/ForClientSection';

// Company logos marquee section (remains unchanged)

function TabSection() {
  const [activeTab, setActiveTab] = React.useState('talent');
  return (
    <div className='flex flex-col items-center text-center my-10 w-full'>
      <div className='flex justify-center gap-4 bg-[#F1F5F9] rounded-full w-fit mx-auto py-2 px-3'>
        <button
          className={`px-8 py-2 rounded-full font-semibold transition-colors focus:outline-none ${
            activeTab === 'talent' ? 'bg-[#02afff] text-white' : 'bg-transparent text-[#747474] hover:bg-[#262C3E]'
          }`}
          onClick={() => setActiveTab('talent')}
        >
          For Talents
        </button>
        <button
          className={`px-8 py-2 rounded-full font-semibold transition-colors focus:outline-none ${
            activeTab === 'client' ? 'bg-[#02afff] text-white ' : 'bg-transparent text-[#747474] hover:bg-[#262C3E]'
          }`}
          onClick={() => setActiveTab('client')}
        >
          For Clients
        </button>
      </div>
    
      <div className='w-full flex flex-col items-center justify-center md:mt-26 mt-10'>
        {activeTab === 'talent' ? (
            // Talent Section
            <>
          <div className='flex flex-col md:flex-row items-center justify-center gap-26 w-full max-w-7xl md:px-0 px-5'>
            <div className='relative w-[400px] h-[500px] md:rounded-3xl overflow-hidden  flex-shrink-0 md:px-0 px-5'>
              <img src={talentimg} alt="Talent" className="w-full h-full object-contain"/>

            </div>
            <div className="flex-1 text-left max-w-3xl mx-auto ">
              <h2 className="text-2xl md:text-5xl font-bold mb-4 text-[#22223b]">We bring the spark to your<br/> Tech journey.</h2>
              <p className="text-[15px] md:text-ssm text-[#22223b] mb-4">
                HNG will transform your Tech Career.<br />
                We offer you various pathways that allow you to upskill yourself into a valuable contributor in the technology space. By joining one of our programs, you will gain
                 valuable skills, significantly<br/> improve your knowledge, and build a network of like-minded people that will take you to the next<br/> level.
                HNG offers a set of programs designed for intermediate to advanced learners who want to rapidly<br/> move forward in their career - and end up in jobs in the best international companies.
              </p>
            </div>
          </div>
          < ForTalentSection />
          </>
        ) : (
          // Client Section
          <>
            <div className='client-container flex flex-col md:flex-row items-center justify-center gap-8 w-full max-w-7xl'>
              <div className='relative bg-[#FAFBFE] py-3 px-8 md:px-40 rounded-xl w-full flex flex-col items-center justify-center overflow-hidden'>
                  {/* Top left confetti */}
                  <img src={splashOne} alt="confetti" className="absolute left-0 top-0 w-60 opacity-60 select-none pointer-events-none" style={{zIndex:1}} />
                  {/* Top right confetti */}
                  <img src={splashTwo} alt="confetti" className="absolute right-0 top-0 w-60 opacity-60 select-none pointer-events-none" style={{zIndex:1}} />
                  <h2 className='text-ssm font-bold mb-6 z-10'>Hitch a Ride with HNG Internship Talent!</h2>
                  <h1 className='text-3xl md:text-5xl font-bold mb-4 z-10 text-center'>TRANSFORMING YOUR <span className="text-[#02afff]">TALENT<br/>POOL</span> WITH HNG INTERNSHIP!</h1>
                  <div className='flex justify-center mt-6 z-10'>
                  <Link to='/'>
                         <a href='#' className='flex items-center space-x-3'>
                          <span className='text-black font-semibold text-xl md:text-2xl'>LET'S  BEGIN!</span>
                             <img src={hngDivArrow} alt="Hire Talents" className='h-5 w-5' />
                             
                         </a>
                     </Link>
                  </div>
                  {/* Bottom left confetti */}
                  <img src={splashOne} alt="confetti" className="absolute left-0 bottom-0 w-28 opacity-60 select-none pointer-events-none" style={{zIndex:1}} />
                  {/* Bottom right confetti */}
                  <img src={splashTwo} alt="confetti" className="absolute right-0 bottom-0 w-28 opacity-60 select-none pointer-events-none" style={{zIndex:1}} />
              </div>
            </div>
            {/* ForClientSection below, not inside client-container */}
            <ForClientSection />
          </>
        )}
      </div>
    </div>
  );
}
import cloudBg1 from '../assets/img/blue-cloud.svg';
import cloudBg2 from '../assets/img/white-cloud.svg';
import parachuteSecond from '../assets/img/parachute_second.svg';
import scrollContainer from '../assets/img/scroll-container.svg';
import scrollAnimation from '../assets/img/scroll-animation.gif';
import tribecx from '../assets/img/tribecx.png';
import upperlink from '../assets/img/upperlink.png';
import verifi from '../assets/img/verifi.png';
import softcom from '../assets/img/softcom.png';
import paystack from '../assets/img/paystack.png';
import parthian from '../assets/img/parthian.png';
import oracle from '../assets/img/oracle.png';
import neukleos from '../assets/img/neukleos.png';
import korapay from '../assets/img/korapay.png';
import intellitech from '../assets/img/intellitech.png';
import i4g from '../assets/img/i4g.png';
import figma from '../assets/img/figma.png';
import bluechip from '../assets/img/bluechip.png';
import chatdesk from '../assets/img/chatdesk.png';
import groove from '../assets/img/groove.png';
import flutterwave from '../assets/img/flutterwave.png';
import talentimg from '../assets/img/talentimg.png';
import hngDivArrow from '../assets/img/hngDivArrow.svg';
import { Link } from 'react-router-dom';


const Home = () => {
  return (
    <div className="w-full">
      <div>
        {/* Euro Section */}
        <section
          className='w-full relative flex flex-col items-center justify-center text-center text-white min-h-[80vh] overflow-hidden'
          style={{ backgroundColor: '#02afff' }}
        >
          <div className="relative z-20 flex flex-col items-center justify-center pt-8 pb-40 w-full md:px-0 px-5">
            <h1 className="text-3xl md:text-7xl font-bold mb-4 drop-shadow-lg">WELCOME TO <br />HNG!</h1>
            <p className="text-[14.5px] md:text-lg max-w-5xl mx-auto mb-8 text-white/90 font-light">
              HNG is a company with a mission — we work with the very best techies to help them enhance their <br/>skills through our
              HNG internship program and build their careers. We also work with clients to find them the best<br/> technical talent across the globe.
            </p>
          </div>
          <img 
            src={cloudBg1} 
            alt="Blue cloud background" 
            className="w-full"
            style={{position: 'absolute', left: 0, bottom: -60, zIndex: 1}}
          />
          <img 
            src={cloudBg2} 
            alt="White cloud overlay" 
            className="w-full"
            style={{position: 'absolute', left: 0, bottom: 0, zIndex: 2}}
          />
          {/* Scroll Container Overlay */}
          <div className="absolute left-1/2 bottom-8 z-30 flex items-center justify-center" style={{transform: 'translateX(-50%)'}}>
            <img src={scrollContainer} alt="Scroll container" className="w-4 h-4 md:w-12 md:h-12" style={{zIndex: 3}} />
            <img src={scrollAnimation} alt="Scroll animation" className="absolute w-5 h-5 md:w-6 md:h-6" style={{zIndex: 4, bottom: '3px', left: '50%', transform: 'translateX(-50%)'}} />
          </div>
          <img
            src={parachuteSecond}
            alt="Parachute animation"
            className="parachute-anim h-50 w-auto absolute top-65 right-0 z-30 
            pointer-events-none select-none"
          />
        </section>

        {/* Additional sections can be added here */}
        <section>
          <div className='text-center'>
            <h2 className='text-xl font-extrabold'>WHERE HNG FINALISTS WORK</h2>
          </div>
          {/* Company logos marquee */}
          <div className="overflow-x-hidden w-full py-8">
            <div className="flex items-center gap-10 animate-marquee whitespace-nowrap" style={{animation: 'company-marquee 18s linear infinite'}}>
              {/* First set of logos */}
              <img src={tribecx} alt="Tribecx" className="h-8 w-auto inline-block" />
              <img src={upperlink} alt="Upperlink" className="h-8 w-auto inline-block" />
              <img src={verifi} alt="Verifi" className="h-8 w-auto inline-block" />
              <img src={softcom} alt="softcom" className="h-8 w-auto inline-block" />
              <img src={paystack} alt="Paystack" className="h-8 w-auto inline-block" />
              <img src={parthian} alt="Parthian" className="h-8 w-auto inline-block" />
              <img src={oracle} alt="Oracle" className="h-8 w-auto inline-block" />
              <img src={neukleos} alt="Neukleos" className="h-8 w-auto inline-block" />
              <img src={korapay} alt="Korapay" className="h-8 w-auto inline-block" />
              <img src={intellitech} alt="Intellitech" className="h-8 w-auto inline-block" />
              <img src={i4g} alt="I4G" className="h-8 w-auto inline-block" />
              <img src={figma} alt="Figma" className="h-8 w-auto inline-block" />
              <img src={bluechip} alt="Bluechip" className="h-8 w-auto inline-block" />
              <img src={chatdesk} alt="Chatdesk" className="h-8 w-auto inline-block" />
              <img src={groove} alt="Groove" className="h-8 w-auto inline-block" />
              <img src={flutterwave} alt="Flutterwave" className="h-8 w-auto inline-block" />
              {/* Duplicate for seamless loop */}
              <img src={tribecx} alt="Tribecx" className="h-8 w-auto inline-block" />
              <img src={upperlink} alt="Upperlink" className="h-8 w-auto inline-block" />
              <img src={verifi} alt="Verifi" className="h-8 w-auto inline-block" />
              <img src={softcom} alt="softcom" className="h-8 w-auto inline-block" />
              <img src={paystack} alt="Paystack" className="h-8 w-auto inline-block" />
              <img src={parthian} alt="Parthian" className="h-8 w-auto inline-block" />
              <img src={oracle} alt="Oracle" className="h-8 w-auto inline-block" />
              <img src={neukleos} alt="Neukleos" className="h-8 w-auto inline-block" />
              <img src={korapay} alt="Korapay" className="h-8 w-auto inline-block" />
              <img src={intellitech} alt="Intellitech" className="h-8 w-auto inline-block" />
              <img src={i4g} alt="I4G" className="h-8 w-auto inline-block" />
              <img src={figma} alt="Figma" className="h-8 w-auto inline-block" />
              <img src={bluechip} alt="Bluechip" className="h-8 w-auto inline-block" />
              <img src={chatdesk} alt="Chatdesk" className="h-8 w-auto inline-block" />
              <img src={groove} alt="Groove" className="h-8 w-auto inline-block" />
              <img src={flutterwave} alt="Flutterwave" className="h-8 w-auto inline-block" />
            </div>
          </div>
          {/* select Talents or For clients */}
          <TabSection />
        </section>
      </div>
    </div>
  )
}

export default Home