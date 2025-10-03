
import internhero1 from '../assets/img/intern-hero-1.webp';
import internhero2 from '../assets/img/intern-hero-2.webp';
import internhero3 from '../assets/img/intern-hero-3.webp';
import splashOne from '../assets/img/splash_one.svg';
import anglepng from '../assets/img/angle.png';
import rightArrow from '../assets/img/rightArrow.png';
import gallery1 from '../assets/img/gallery_1.webp';
import herobadge from '../assets/img/herobadge.png';
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import uniqueimg from '../assets/img/unique-img.png';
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
import modell from '../assets/img/modell.webp';
import group from '../assets/img/group.svg'
import group1 from '../assets/img/group-1.svg'
import group2 from '../assets/img/group-2.svg'
import checkMark from '../assets/img/check-mark.png';
import badge from '../assets/img/badgedream.svg';
import logooBlue from '../assets/img/logooblue.svg';
import hndtorightarrow from '../assets/img/hndtorightarrow.svg';
import flashHNGicon from '../assets/img/flashHNGicon.svg';
import torightarrow from '../assets/img/rightArrow.png';
import gallery2 from '../assets/img/gallery_2.webp';
import gallery3 from '../assets/img/gallery_3.webp';
import gallery4 from '../assets/img/gallery_4.webp';
import gallery5 from '../assets/img/gallery_5.webp';
import gallery6 from '../assets/img/gallery_6.webp';
import gallery7 from '../assets/img/gallery_7.webp';
import gallery8 from '../assets/img/gallery_8.webp';
import gallery9 from '../assets/img/gallery_9.webp';
import gallery10 from '../assets/img/gallery_10.webp';
import vid1 from '../assets/img/vid-1.mp4';
import vid2 from '../assets/img/vid-2.mp4';
import vid3 from '../assets/img/vid-3.mp4';
import rocket1 from '../assets/img/swag-jobs-2.svg';
import rocket2 from '../assets/img/swag-jobs-3.svg';
import rocket3 from '../assets/img/swag-jobs-4.svg';
import model from '../assets/img/model.png';
import model1 from '../assets/img/model1.png';
import model2 from '../assets/img/model2.png';
import model3 from '../assets/img/model3.png';
import model4 from '../assets/img/model4.png';
import model5 from '../assets/img/model5.png';
import model6 from '../assets/img/model6.png';
import model7 from '../assets/img/model7.png';
import learnbadge from '../assets/img/learnbadge.png';

import gift1 from '../assets/img/gift1.svg'



const Hnginternship = () => {
  // Card slider state for Life-changing Stories
  const [currentCard, setCurrentCard] = useState(0);
  const totalCards = 8; // Update this if you change the number of cards
  const cardWidth = 352; // px, matches your transform
  const handlePrev = () => {
    setCurrentCard((prev) => Math.max(prev - 1, 0));
  };
  const handleNext = () => {
    setCurrentCard((prev) => Math.min(prev + 1, totalCards - 1));
  };
  const heroImages = [internhero1, internhero2, internhero3];
  const [currentHero, setCurrentHero] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentHero((prev) => (prev + 1) % heroImages.length);
    }, 5000); // Change every 7 seconds
    return () => clearInterval(interval);
  }, []);
  return (
    <section>
  <div className="relative min-h-[85vh] w-full bg-[#1CB1FF]">
      {/* Overlay image at right bottom, reduced width */}
      <img
  src={learnbadge}
  alt="background overlay"
  className="absolute right-0 -bottom-55 w-[600px] h-[400px] md:w-370 md:h-270 -top-8 object-contain pointer-events-none z-0"
      />
      {/* Decorative badge on section background, right side above logo */}
      <img
  src={herobadge}
  alt="hero badge"
  className="absolute right-4 md:right-32 top-4 md:top-16 w-16 md:w-32 h-auto object-contain z-20 pointer-events-none"
      />
      {/* Your content goes here */}
      <div className="relative z-10 flex flex-col md:flex-row justify-between items-center max-w-[90rem] mx-auto px-8 pt-16 md:pt-36 ">
  <div className="flex-1 flex flex-col items-start justify-start text-left mt-2 md:mt-0 w-full" style={{maxWidth: 'none'}}>
          <div className="inline-flex items-center bg-white px-4 py-1 rounded-full mb-4 font-light ">
            <span className="text-sm md:text-base">HNG</span>
            <img src={anglepng} alt="HNG Internship" className="h-2 w-2 mx-1" />
            <span className="font-light text-sm md:text-base">Internship</span>
          </div>
          <div className="w-full max-w-none md:max-w-[900px] lg:max-w-[1200px]">
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-8">Ready to put your skills to<br/> the test? Join HNG <br/>
              Internship 13!</h1>
            <p className='text-ssm md:text-ssm text-white font-light mb-4'> HNG Internship is a fast-paced bootcamp for learning digital skills.
               It's focused on advanced learners and those with some pre-knowledge, and it gets people into shape for job offers.
                In the HNG bootcamp, you work in teams to build apps and 
              solve problems. The next cohort start date will soon be announced. Open to coders, designers, product managers and many more.</p>
          </div>
          <div className=' flex space-x-4'>
            <Link to="/register" className="bg-white rounded-full px-6 py-2 text-ssm font-semibold ">Enroll for free!
            </Link>
            <Link to="/register" className=" inline-block bg-transparent text-white border border-white px-6 py-2 
              rounded-full text-sm md:text-base">Invite Someone to Enroll
              <span>
                <img src={rightArrow} alt='arrow' className='inline-block h-5 w-5 ml-3 invert brightness-200'/>
              </span>
            </Link>
          </div>
        </div>
        <div className="mt-6 md:mt-0 ">
          <div className="relative flex items-center justify-center w-full h-full">
            
            <img src={heroImages[currentHero]} alt="hero overlay" className=" h-76 w-86 md:h-136 md:w-166 object-cover transition-all duration-500" style={{zIndex: 2}} />
          </div>
         
        </div>
      </div>
    </div>


    {/* Additional content below the hero section */}
    <div className='w-full px-4 md:px-26 flex justify-between mx-auto pt-8 md:pt-12'>
      <div className=''>
        <h2 className='text-sm font-light md:text-xl mb-4 font-light text-[#B0B0B0]'>OUR FINALISTS WORK IN GLOBAL COMPANIES, AND EARN AT INTERNATIONAL LEVELS</h2>
      </div>
      <div className="overflow-x-hidden w-full py-8 px-2">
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
    </div>


   {/* Premium Upgrade Section */}
    <div className="w-full flex justify-center items-center md:pt-36 pt-16 px-4 md:px-26">
      <div className="relative flex flex-col md:flex-row items-center bg-[#01AEFF] rounded-xl shadow-xl w-full max-w-[1600px] min-h-[380px]">
        {/* Left: Text and Benefits */}
        <div className="flex-1 p-10 md:p-16 flex flex-col justify-center">
          <div className="mb- text-white">
            <h2 className="text-3xl md:text-4xl font-bold  mb-1">Upgrade to Premium!</h2>
           
              <h4 className='font-light'>The internship is free - but Premium takes you further</h4>
              <p className='font-light'>- Priority access to hiring opportunities through HNG’s partner network.</p>
              <p className='font-light'>- Exclusive sessions like CV review, Mock Interviews etc</p>
              <p className='font-light'>- Extra resources & tools to sharpen your skills.</p>
              <p className='font-light mb-8'>- Premium-only networking channels with serious, career-focused peers.</p>
            
            <Link to="/payment" className="bg-white font-light text-black rounded-full px-2.5 py-2 text-sm  flex items-center gap-1 w-fit md:px-3 md:py-3 ">
              Proceed to Payment Page
              <img src={rightArrow} alt="arrow" className="h-4 w-4 inline-block " />
            </Link>
          </div>
        </div>
        {/* Right: Image and Registration Button */}
        <div className="flex-1 flex flex-col items-center justify-center relative min-h-[400px]">
          <div className="relative w-full flex justify-center items-center" style={{height: '400px'}}>
            <img src={splashOne} alt="splash" className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[570px] md:w-[590px] md:h-[470px] z-0" style={{pointerEvents: 'none'}} />
            <img src={internhero2} alt="Premium Upgrade" className="relative w-[330px] h-[280px] md:w-[380px] md:h-[380px] object-cover rounded-xl z-10" style={{marginTop: '0px'}} />
          </div>
          <div className="absolute top-0 right-0">
            <span className="bg-[#0a7fc1] text-white px-8 py-3 rounded-full font-semibold text-sm shadow-xl">Complete Your Registration</span>
          </div>
        </div>
      </div>
    </div>
     

     {/* next section */}
      <section className="w-full flex flex-col md:flex-row items-center justify-center pt-24 md:pt-48 px-6 md:px-16 md:gap-26 gap-10">
        {/* Left: Main image only */}
        <div className="flex-1 flex justify-center items-center min-w-[350px] max-w-[520px]">
          <img src={modell} alt="HNG students" className="rounded-2xl w-full h-[620px] object-cover" />
        </div>
        {/* Right: Heading, description, stats, CTA */}
        <div className="flex-2 flex flex-col justify-center items-start max-w-[700px]">
          <h2 className="text-4xl md:text-5xl font-semibold text-[#22223B] mb-6 leading-tight">HNG is for those who believe that they are special...</h2>
          <p className="text-ssm text-gray-700 mb-8">HNG is focused on the best of the best. We allow you to work with other very smart techies
             to collaboratively learn and build solutions in an 8-week, intensive bootcamp. Open to students
              and those already in jobs. At the end of the program, we offer apprenticeships and job placement
              in international companies. Think you have what it takes? Take the test below to stand a chance to join our internship</p>
          <div className="flex flex-row md:gap-20 gap-14 mb-8 w-full justify-center">
            <div className="flex flex-col items-center">
              <img src={group} alt='' className='w-12 h-12'/>
              <span className="md:text-6xl text-4xl font-bold text-[#22223B]">3K+</span>
              <span className="text-gray-500 text-sm">Finalists</span>
            </div>
            <div className="flex flex-col items-center">
              <img src={group1} alt='' className='w-12 h-12'/>
              <span className="md:text-6xl text-4xl font-bold text-[#22223B]">10+</span>
              <span className="text-gray-500 text-sm">Tech tracks</span>
            </div>
            <div className="flex flex-col items-center">
              <img src={group2} alt='' className='w-12 h-12'/>
              <span className="md:text-6xl text-4xl font-bold text-[#22223B]">21+</span>
              <span className="text-gray-500 text-sm">Countries</span>
            </div>
          </div>

          <div className='flex justify-center w-full'>
            <button className="bg-[#19bfff] text-white rounded-full px-16 py-2 text-ssm font-light shadow hover:bg-[#01AEFF]  ">Take Test</button>
          </div>
        </div>
      </section>

      {/* next unique section */}
      <div className="w-full flex flex-col md:flex-row items-center justify-center pt-24 md:pt-48 px-6 md:px-15 md:gap-26 gap-10">
        
        {/* left: Heading, description, stats, CTA */}
        <div className="flex-2 flex flex-col justify-center items-start max-w-[700px]">
          <h2 className="text-4xl md:text-5xl font-semibold text-[#22223B] mb-6 leading-tight">What unique advantage does HNG Internship give you?</h2>
          <div className="flex flex-row items-start gap-3 pb-4">
            <img src={checkMark} alt="check mark" className="w-7 h-7 mt-1" />
            <div className="flex flex-col">
              <h1 className="font-semibold text-ssm md:text-ssm">Practical project-based learning:</h1>
              <p className='text-ssm  font-light'>HNG Internship offers hands-on experience in real-world projects, allowing participants to apply their skills in a practical setting.</p>
            </div>
          </div>
          {/*  unique 2 */}
          <div className="flex flex-row items-start gap-3 pb-4"> 
            <img src={checkMark} alt="check mark" className="w-7 h-7 mt-1" />
            <div className="flex flex-col">
              <h1 className="font-semibold text-ssm md:text-ssm">Not sure You can work under pressure? You’ll know here!</h1>
              <p className='text-ssm  font-light'>HNG provides an environment where participants can test and improve their skills under challenging conditions, ensuring they are equipped for success in tech roles.</p>
            </div>
          </div>
          {/*  unique 3 */}
          <div className="flex flex-row items-start gap-3">
            <img src={checkMark} alt="check mark" className="w-7 h-7 mt-1" />
            <div className="flex flex-col">
              <h1 className="font-semibold text-ssm md:text-ssm">Mentorship & Community Support:</h1>
              <p className='text-ssm  font-light'>Participants receive project tasks from industry professionals and collaborate with peers, enhancing their learning experience and expanding their networks.</p>
            </div>
          </div>
          <div>
            <Link to="/register" className="bg-[#19bfff] text-white rounded-full px-5 py-2 text-sm 
            font-bold shadow hover:bg-[#01AEFF] mt-8 inline-block">Enroll for free!</Link>
          </div>
        </div>
        {/* right: Main image only */}
        <div className="flex-1 flex justify-center items-center min-w-[350px] max-w-[520px] ">
           <div className="relative w-full flex justify-center items-center" style={{height: '400px'}}>
            <img src={splashOne} alt="splash" className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[770px] md:w-[590px] md:h-[470px] z-0" style={{pointerEvents: 'none'}} />
            <img src={logooBlue} alt="hiretalent-logo" className="h-96 w-86 md:h-116 md:w-96 mx-1" /> 
            <img src={uniqueimg} alt="hero overlay" className="absolute top-30 left-[45%] md:top-26
             -translate-x-1/2 h-56 w-66 md:h-66 md:w-76 object-cover"/>
             <img src={badge} alt="hero overlay" className="absolute top-85 left-[45%] md:top-90
             -translate-x-1/2 h-16 w-126 md:h-20 md:w-126 object-cover rounded-xl"/>
          </div>
           
        </div>
      </div>

      {/* next next section */}
      <div className='w-full '>
         <div className='max-w-8xl mx-auto mt-20 md:mt-40 px-4 sm:px-4 lg:px-26 text-center'>
            <h1 className='text-3xl md:text-5xl font-bold'>Check out past Cohorts!</h1>
            <div className='flex flex-row items-center justify-center gap-4'>
                <img src={hndtorightarrow} alt='' className='h-12 w-12' />
                <p className='text-ssm md:text-ssm font-light'>Join us as we look back on the incredible journeys of our past internship cohorts!.

          </p>
                <img src={flashHNGicon} alt='' className='h-12 w-12 ' />
            </div>
        </div>

        {/* image grid */}
        <div className='max-w-8xl mx-auto mt-10 md:mt-10 px-4 sm:px-10 md:px-34 grid grid-cols-1  md:grid-cols-3 gap-8'>
             <div className='bg-white rounded-xl shadow border border-gray-200 w-100 overflow-hidden '>
                <img src={gallery1} alt='cohort-image' className='w-full h-52 object-cover transform transition duration-200 ease-in-out hover:scale-110 '/>
                <div className='flex justify-between items-center mt-4 px-5'>
                  <img src={logooBlue} alt='company-logo' className='h-7 w-auto mt-2 '/> 
                  <div>
                    <h1 className='text-ssm font-bold'>HNG Internship 11</h1>
                  </div>
                </div>
                <p className='text-ssm font-bold mt-7 px-5 pb-4 text-[#00AFFF]'>View HNG Internship 11
                   <span>
                    
                
               <img src={torightarrow} alt="Right arrow" className='h-5 w-5 inline-block ml-2'
                  style={{ filter: 'invert(46%) sepia(97%) saturate(7492%) hue-rotate(176deg) brightness(101%) contrast(101%)' }} />


                   </span>
                   </p>
             </div>
             {/*2 */}
              <div className='bg-white rounded-xl shadow border border-gray-200 w-100 overflow-hidden '>
                <img src={gallery2} alt='cohort-image' className='w-full h-52 object-cover transform transition duration-200 ease-in-out hover:scale-110 '/>
                <div className='flex justify-between items-center mt-4 px-5'>
                  <img src={logooBlue} alt='company-logo' className='h-7 w-auto mt-2 '/> 
                  <div>
                    <h1 className='text-ssm font-bold'>HNG Internship X</h1>
                  </div>
                </div>
                <p className='text-ssm font-bold mt-7 px-5 pb-4 text-[#00AFFF]'>View HNG Internship X
                   <span>
                    
                
               <img src={torightarrow} alt="Right arrow" className='h-5 w-5 inline-block ml-2'
                  style={{ filter: 'invert(46%) sepia(97%) saturate(7492%) hue-rotate(176deg) brightness(101%) contrast(101%)' }} />


                   </span>
                   </p>
             </div>
             {/*3 */}
              <div className='bg-white rounded-xl shadow border border-gray-200 w-100 overflow-hidden '>
                <img src={gallery3} alt='cohort-image' className='w-full h-52 object-cover transform transition duration-200 ease-in-out hover:scale-110 '/>
                <div className='flex justify-between items-center mt-4 px-5'>
                  <img src={logooBlue} alt='company-logo' className='h-7 w-auto mt-2 '/> 
                  <div>
                    <h1 className='text-ssm font-bold'>HNG Internship 5</h1>
                  </div>
                </div>
                <p className='text-ssm font-bold mt-7 px-5 pb-4 text-[#00AFFF]'>View HNG Internship 5
                   <span>
                    
                
               <img src={torightarrow} alt="Right arrow" className='h-5 w-5 inline-block ml-2'
                  style={{ filter: 'invert(46%) sepia(97%) saturate(7492%) hue-rotate(176deg) brightness(101%) contrast(101%)' }} />


                   </span>
                   </p>
             </div>
              {/*4 */}
               <div className='bg-white rounded-xl shadow border border-gray-200 w-100 overflow-hidden '>
                <img src={gallery4} alt='cohort-image' className='w-full h-52 object-cover transform transition duration-200 ease-in-out hover:scale-110 '/>
                <div className='flex justify-between items-center mt-4 px-5'>
                  <img src={logooBlue} alt='company-logo' className='h-7 w-auto mt-2 '/> 
                  <div>
                    <h1 className='text-ssm font-bold'>HNG Internship 7</h1>
                  </div>
                </div>
                <p className='text-ssm font-bold mt-7 px-5 pb-4 text-[#00AFFF]'>View HNG Internship 7
                   <span>
                    
                
               <img src={torightarrow} alt="Right arrow" className='h-5 w-5 inline-block ml-2'
                  style={{ filter: 'invert(46%) sepia(97%) saturate(7492%) hue-rotate(176deg) brightness(101%) contrast(101%)' }} />


                   </span>
                   </p>
             </div>
              {/*5 */}
               <div className='bg-white rounded-xl shadow border border-gray-200 w-100 overflow-hidden '>
                <img src={gallery5} alt='cohort-image' className='w-full h-52 object-cover transform transition duration-200 ease-in-out hover:scale-110 '/>
                <div className='flex justify-between items-center mt-4 px-5'>
                  <img src={logooBlue} alt='company-logo' className='h-7 w-auto mt-2 '/> 
                  <div>
                    <h1 className='text-ssm font-bold'>HNG Internship 6</h1>
                  </div>
                </div>
                <p className='text-ssm font-bold mt-7 px-5 pb-4 text-[#00AFFF]'>View HNG Internship 6
                   <span>
                    
                
               <img src={torightarrow} alt="Right arrow" className='h-5 w-5 inline-block ml-2'
                  style={{ filter: 'invert(46%) sepia(97%) saturate(7492%) hue-rotate(176deg) brightness(101%) contrast(101%)' }} />


                   </span>
                   </p>
             </div>
              {/*6 */}
               <div className='bg-white rounded-xl shadow border border-gray-200 w-100 overflow-hidden '>
                <img src={gallery6} alt='cohort-image' className='w-full h-52 object-cover transform transition duration-200 ease-in-out hover:scale-110 '/>
                <div className='flex justify-between items-center mt-4 px-5'>
                  <img src={logooBlue} alt='company-logo' className='h-7 w-auto mt-2 '/> 
                  <div>
                    <h1 className='text-ssm font-bold'>HNG Internship 8</h1>
                  </div>
                </div>
                <p className='text-ssm font-bold mt-7 px-5 pb-4 text-[#00AFFF]'>View HNG Internship 8
                   <span>
                    
                
               <img src={torightarrow} alt="Right arrow" className='h-5 w-5 inline-block ml-2'
                  style={{ filter: 'invert(46%) sepia(97%) saturate(7492%) hue-rotate(176deg) brightness(101%) contrast(101%)' }} />


                   </span>
                   </p>
             </div>
             {/* 7 */}
             <div className='bg-white rounded-xl shadow border border-gray-200 w-100 overflow-hidden '>
                <img src={gallery7} alt='cohort-image' className='w-full h-52 object-cover transform transition duration-200 ease-in-out hover:scale-110 '/>
                <div className='flex justify-between items-center mt-4 px-5'>
                  <img src={logooBlue} alt='company-logo' className='h-7 w-auto mt-2 '/> 
                  <div>
                    <h1 className='text-ssm font-bold'>HNG Internship 2</h1>
                  </div>
                </div>
                <p className='text-ssm font-bold mt-7 px-5 pb-4 text-[#00AFFF]'>View HNG Internship 2
                   <span>
                    
                
               <img src={torightarrow} alt="Right arrow" className='h-5 w-5 inline-block ml-2'
                  style={{ filter: 'invert(46%) sepia(97%) saturate(7492%) hue-rotate(176deg) brightness(101%) contrast(101%)' }} />


                   </span>
                   </p>
             </div>
             {/* 8 */}
              <div className='bg-white rounded-xl shadow border border-gray-200 w-100 overflow-hidden '>
                <img src={gallery8} alt='cohort-image' className='w-full h-52 object-cover transform transition duration-200 ease-in-out hover:scale-110 '/>
                <div className='flex justify-between items-center mt-4 px-5'>
                  <img src={logooBlue} alt='company-logo' className='h-7 w-auto mt-2 '/> 
                  <div>
                    <h1 className='text-ssm font-bold'>HNG Internship X</h1>
                  </div>
                </div>
                <p className='text-ssm font-bold mt-7 px-5 pb-4 text-[#00AFFF]'>View HNG Internship X
                   <span>
                    
                
               <img src={torightarrow} alt="Right arrow" className='h-5 w-5 inline-block ml-2'
                  style={{ filter: 'invert(46%) sepia(97%) saturate(7492%) hue-rotate(176deg) brightness(101%) contrast(101%)' }} />


                   </span>
                   </p>
             </div>
             {/* 9 */}
              <div className='bg-white rounded-xl shadow border border-gray-200 w-100 overflow-hidden '>
                <img src={gallery9} alt='cohort-image' className='w-full h-52 object-cover transform transition duration-200 ease-in-out hover:scale-110 '/>
                <div className='flex justify-between items-center mt-4 px-5'>
                  <img src={logooBlue} alt='company-logo' className='h-7 w-auto mt-2 '/> 
                  <div>
                    <h1 className='text-ssm font-bold'>HNG Internship 3</h1>
                  </div>
                </div>
                <p className='text-ssm font-bold mt-7 px-5 pb-4 text-[#00AFFF]'>View HNG Internship 3
                   <span>
                    
                
               <img src={torightarrow} alt="Right arrow" className='h-5 w-5 inline-block ml-2'
                  style={{ filter: 'invert(46%) sepia(97%) saturate(7492%) hue-rotate(176deg) brightness(101%) contrast(101%)' }} />


                   </span>
                   </p>
             </div>
              {/* 10 */}
               <div className='bg-white rounded-xl shadow border border-gray-200 w-100 overflow-hidden '>
                <img src={gallery10} alt='cohort-image' className='w-full h-52 object-cover transform transition duration-200 ease-in-out hover:scale-110 '/>
                <div className='flex justify-between items-center mt-4 px-5'>
                  <img src={logooBlue} alt='company-logo' className='h-7 w-auto mt-2 '/> 
                  <div>
                    <h1 className='text-ssm font-bold'>HNG Internship 4</h1>
                  </div>
                </div>
                <p className='text-ssm font-bold mt-7 px-5 pb-4 text-[#00AFFF]'>View HNG Internship 4
                   <span>
                    
                
               <img src={torightarrow} alt="Right arrow" className='h-5 w-5 inline-block ml-2'
                  style={{ filter: 'invert(46%) sepia(97%) saturate(7492%) hue-rotate(176deg) brightness(101%) contrast(101%)' }} />


                   </span>
                   </p>
             </div>
        </div>
      </div>
      
      {/* SE section */}
      <div className='w-full'>
         <div className='max-w-8xl mx-auto mt-20 md:mt-40 px-4 sm:px-4 lg:px-26 text-center'>
            <h1 className='text-3xl md:text-5xl font-bold'>Featured HNG Talent</h1>
            <div className='flex flex-row items-center justify-center gap-4'>
                <img src={hndtorightarrow} alt='' className='h-12 w-12' />
                <p className='text-ssm md:text-ssm font-light'>Many people say that HNG had a lasting, positive impact on their lives.

          </p>
                <img src={flashHNGicon} alt='' className='h-12 w-12 ' />
            </div>
        </div>
          {/* video grid */}
        <div className='max-w-8xl mx-auto mt-10 md:mt-10 px-4 sm:px-4 md:px-34 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 pb-20'>
          <div className=''>
            <iframe className='h-[300px] w-full rounded-[20px] object-cover object-bottom undefined' src={vid1} title="YouTube video player" 
            frameBorder="0" allow="accelerometer; clipboard-write; encrypted-media; 
            gyroscope; picture-in-picture; web-share" allowFullScreen></iframe>
            <div>
              <h1 className='text-ssm font-bold my-3.5'>Eleno Unodi</h1>
              <p className='text-ssm font-light'>Product Designer</p>
            </div>
          </div>
          <div className=''>
            <iframe className='h-[300px] w-full rounded-[20px] object-cover object-bottom undefined' src={vid2} title="YouTube video player" 
            frameBorder="0" allow="accelerometer;  clipboard-write; encrypted-media; 
            gyroscope; picture-in-picture; web-share" allowFullScreen></iframe>
            <div>
              <h1 className='text-ssm font-bold my-3.5'>James Ishaku</h1>
              <p className='text-ssm font-light'>Developer</p>
            </div>
          </div>
          <div className=''>
            <iframe className='h-[300px] w-full rounded-[20px] object-cover object-bottom undefined' src={vid3} title="YouTube video player" 
            frameBorder="0" allow="accelerometer; clipboard-write; encrypted-media; 
            gyroscope; picture-in-picture; web-share" allowFullScreen></iframe>
            <div>
              <h1 className='text-ssm font-bold my-3.5'>Michael Akinike</h1>
              <p className='text-ssm font-light'>Product Manager</p>
            </div>
          </div>
          </div>
      </div>

      {/* How it works section */}
      <section className='relative mb-36 flex w-full flex-col items-center justify-center px-container-base lg:px-container-lg xl:px-container-xl'>
      <div className='sticky top-[35vh] text-center'>
        <div className='opacity-90'>
            <h2 className='items-center justify-center text-[5rem] font-[700] tracking-tight md:text-[8rem]'>How It works</h2>
        </div>

      </div>

      <div className='sticky top-[25vh] flex w-full justify-center'>
  <div className='flex min-h-[400px] max-w-sm flex-col justify-between rounded-[20px] bg-[#74E9DB] p-5 ' style={{ opacity: 1, transform: 'rotate(-15deg)' }}>
         <img src={rocket1} alt='join cohort' className='loading-lazy w-50 h-50 bg-transparent' />
         <p className='text-[1.7em] font-[700] tracking-tight md:text-[2.2em]'>Fill the Application form</p>
        </div>

      </div>
      <div className='sticky top-[25vh] flex w-full justify-center'>
        <div className='flex min-h-[400px] max-w-sm flex-col justify-between rounded-[20px] bg-[#BAE3F4] p-5 ' style={{ opacity: 1, transform: 'rotate(-10deg)' }}>
         <img src={rocket2} alt='join cohort' className='loading-lazy w-50 h-50 bg-transparent' />
         <p className='text-[1.7em] font-[700] tracking-tight md:text-[2.2em]'>Select the track you want to learn</p>
        </div>

      </div>
      <div className='sticky top-[25vh] flex w-full justify-center'>
        <div className='flex min-h-[400px] max-w-sm flex-col justify-between rounded-[20px] bg-[#F8F2FC] p-5 
        ' style={{ opacity: 1, transform: 'rotate(-5deg)' }}>
         <img src={rocket3} alt='join cohort' className='loading-lazy w-50 h-50 bg-transparent' />
         <p className='text-[1.7em] font-[700] tracking-tight md:text-[2.2em]'>You will be invited to slack when it has started</p>
        </div>

      </div>
</section>
      

      {/* Final CTA Section */}
  <section className='relative mb-24 mt-32 h-min w-full max-w-[1700px] overflow-hidden px-4 sm:px-10 md:px-26 text-center'>
        <div className='flex flex-col items-center justify-center'>
          <h2 className=''>Life-changing Stories</h2>
          <p>Read how HNG Internship changed the lives of interns who attended the program over the years.</p>
        </div>
      {/* Final-next Section */}
      <div className='mb-19 mt-9'>
        <div className='relative mb-8 mt-3 flex w-full flex-col'>
          <div className='overflow-hidden'>
            <div className='flex ml-0 justify-start py-5'
              style={{
                transform: `translate3d(-${currentCard * cardWidth}px, 0px, 0px)`,
                transition: 'all 0.25s ease 0s'
              }}>
                <div className='min-w-0 shrink-0 grow-0 pl-4 basis-[100%] md:basis-[33.3%]'>
                  <div className='flex h-full flex-col justify-between rounded-[1rem] border border-[#f2f2f2] bg-white px-8 py-6 shadow'>
                        <div className='flex flex-col'>
                            <p className='font-[700]'>Superb!</p>
                              <p className='my-3 mt-3 max-w-[48.875rem] text-[0.7rem] font-[500] leading-[1.5rem] md:text-[0.8rem] md:leading[1.5rem] xxl:max-w-[55.875rem] xxl:text-[0.9rem]'>
                                 “I am excited to share my experience as a backend developer in the HNGX internship and how it led to my career breakthrough. As a backend developer, I was looking 
                                 for an opportunity to sharpen my skills and gain practical experience. The HNGX internship provided that and so much more. ”
                                </p>

                              
                        </div>
                        <div className='mt-5 flex gap-x-4'>
                             <img src={model} className='w-30 h-30  h-max w-max'/>
                             <div className='flex flex-col'>
                                  <p className='max-w-[48.875rem] text-[0.7rem] font-bold  leading-[1.5rem] md:text-[0.8rem] 
                                  md:leading-[1.5rem] xxl:max-w-[55.875rem] xxl:text-[0.9rem]'>Dorcas Samuel</p>
                                  <span className='flex'>
                                    <p className='max-w-[48.875rem] text-[0.7rem] font-medium leading-[1.5rem] text-gray-400 md:text-[0.8rem]
                                     md:leading-[1.5rem] xxl:max-w-[55.875rem] xxl:text-[0.9rem]'>Complete</p>
                                     <p className='ml-2 max-w-[48.875rem] text-[0.7rem] font-medium leading-[1.5rem] text-gray-400 md:text-[0.8rem]
                                     md:leading-[1.5rem] xxl:max-w-[55.875rem] xxl:text-[0.9rem]'>HNG9 (2025)</p>
                                  </span>
                             </div>
                        </div>
                  </div>

                </div>
                {/* 2 */}
                <div className='min-w-0 shrink-0 grow-0 pl-4 basis-[100%] md:basis-[33.3%]'>
                  <div className='flex h-full flex-col justify-between rounded-[1rem] border border-[#f2f2f2] bg-white px-8 py-6 shadow'>
                        <div className='flex flex-col'>
                            <p className='font-[700]'>Superb!</p>
                              <p className='my-3 mt-3 max-w-[48.875rem] text-[0.7rem] font-[500] leading-[1.5rem] md:text-[0.8rem] md:leading[1.5rem] xxl:max-w-[55.875rem] xxl:text-[0.9rem]'>
                                “I am excited to share my experience as a backend developer in the HNGX internship and how it led to my career 
                                breakthrough. As a backend developer, I was looking for an opportunity to sharpen my skills and gain practical experience. The HNGX internship provided that and so much more. ” 
                                </p>

                              
                        </div>
                        <div className='mt-5 flex gap-x-4'>
                             <img src={model1} className='w-30 h-30  h-max w-max'/>
                             <div className='flex flex-col'>
                                  <p className='max-w-[48.875rem] text-[0.7rem] font-bold  leading-[1.5rem] md:text-[0.8rem] 
                                  md:leading-[1.5rem] xxl:max-w-[55.875rem] xxl:text-[0.9rem]'>Dorcas Samuel</p>
                                  <span className='flex'>
                                    <p className='max-w-[48.875rem] text-[0.7rem] font-medium leading-[1.5rem] text-gray-400 md:text-[0.8rem]
                                     md:leading-[1.5rem] xxl:max-w-[55.875rem] xxl:text-[0.9rem]'>Complete</p>
                                     <p className='ml-2 max-w-[48.875rem] text-[0.7rem] font-medium leading-[1.5rem] text-gray-400 md:text-[0.8rem]
                                     md:leading-[1.5rem] xxl:max-w-[55.875rem] xxl:text-[0.9rem]'>HNG9 (2025)</p>
                                  </span>
                             </div>
                        </div>
                  </div>

                </div>
                {/* 3 */}
                <div className='min-w-0 shrink-0 grow-0 pl-4 basis-[100%] md:basis-[33.3%]'>
                  <div className='flex h-full flex-col justify-between rounded-[1rem] border border-[#f2f2f2] bg-white px-8 py-6 shadow'>
                        <div className='flex flex-col'>
                            <p className='font-[700]'>Superb!</p>
                              <p className='my-3 mt-3 max-w-[48.875rem] text-[0.7rem] font-[500] leading-[1.5rem] md:text-[0.8rem] md:leading[1.5rem] xxl:max-w-[55.875rem] xxl:text-[0.9rem]'>
                                “I am excited to share my experience as a backend developer in the HNGX internship and how it led to my career breakthrough. As a backend developer, I was looking for an opportunity to sharpen my skills and gain practical experience. The HNGX internship provided that and so much more. ”
                                </p>

                              
                        </div>
                        <div className='mt-5 flex gap-x-4'>
                             <img src={model2} className='w-30 h-30  h-max w-max'/>
                             <div className='flex flex-col'>
                                  <p className='max-w-[48.875rem] text-[0.7rem] font-bold  leading-[1.5rem] md:text-[0.8rem] 
                                  md:leading-[1.5rem] xxl:max-w-[55.875rem] xxl:text-[0.9rem]'>Dorcas Samuel</p>
                                  <span className='flex'>
                                    <p className='max-w-[48.875rem] text-[0.7rem] font-medium leading-[1.5rem] text-gray-400 md:text-[0.8rem]
                                     md:leading-[1.5rem] xxl:max-w-[55.875rem] xxl:text-[0.9rem]'>Complete</p>
                                     <p className='ml-2 max-w-[48.875rem] text-[0.7rem] font-medium leading-[1.5rem] text-gray-400 md:text-[0.8rem]
                                     md:leading-[1.5rem] xxl:max-w-[55.875rem] xxl:text-[0.9rem]'>HNG9 (2025)</p>
                                  </span>
                             </div>
                        </div>
                  </div>

                </div>
                {/* 4 */}
                <div className='min-w-0 shrink-0 grow-0 pl-4 basis-[100%] md:basis-[33.3%]'>
                  <div className='flex h-full flex-col justify-between rounded-[1rem] border border-[#f2f2f2] bg-white px-8 py-6 shadow'>
                        <div className='flex flex-col'>
                            <p className='font-[700]'>Superb!</p>
                              <p className='my-3 mt-3 max-w-[48.875rem] text-[0.7rem] font-[500] leading-[1.5rem] md:text-[0.8rem] md:leading[1.5rem] xxl:max-w-[55.875rem] xxl:text-[0.9rem]'>
                                “I am excited to share my experience as a backend developer in the HNGX internship and how it led to my career breakthrough. As a backend developer, I was looking for an opportunity to sharpen my skills and gain practical experience. The HNGX internship provided that and so much more. ”
                                </p>

                              
                        </div>
                        <div className='mt-5 flex gap-x-4'>
                             <img src={model3} className='w-30 h-30  h-max w-max'/>
                             <div className='flex flex-col'>
                                  <p className='max-w-[48.875rem] text-[0.7rem] font-bold  leading-[1.5rem] md:text-[0.8rem] 
                                  md:leading-[1.5rem] xxl:max-w-[55.875rem] xxl:text-[0.9rem]'>Dorcas Samuel</p>
                                  <span className='flex'>
                                    <p className='max-w-[48.875rem] text-[0.7rem] font-medium leading-[1.5rem] text-gray-400 md:text-[0.8rem]
                                     md:leading-[1.5rem] xxl:max-w-[55.875rem] xxl:text-[0.9rem]'>Complete</p>
                                     <p className='ml-2 max-w-[48.875rem] text-[0.7rem] font-medium leading-[1.5rem] text-gray-400 md:text-[0.8rem]
                                     md:leading-[1.5rem] xxl:max-w-[55.875rem] xxl:text-[0.9rem]'>HNG9 (2025)</p>
                                  </span>
                             </div>
                        </div>
                  </div>

                </div>
                {/* 5 */}
                <div className='min-w-0 shrink-0 grow-0 pl-4 basis-[100%] md:basis-[33.3%]'>
                  <div className='flex h-full flex-col justify-between bg-white rounded-[1rem] border border-[#f2f2f2] px-8 py-6 shadow'>
                        <div className='flex flex-col'>
                            <p className='font-[700]'>Superb!</p>
                              <p className='my-3 mt-3 max-w-[48.875rem] text-[0.7rem] font-[500] leading-[1.5rem] md:text-[0.8rem] md:leading[1.5rem] xxl:max-w-[55.875rem] xxl:text-[0.9rem]'>
                                “I am excited to share my experience as a backend developer in the HNGX internship and how it led to my career breakthrough. As a backend developer, I was looking for an opportunity to sharpen my skills and gain practical experience. The HNGX internship provided that and so much more. ”
                                </p>

                              
                        </div>
                        <div className='mt-5 flex gap-x-4'>
                             <img src={model4} className='w-30 h-30  h-max w-max'/>
                             <div className='flex flex-col'>
                                  <p className='max-w-[48.875rem] text-[0.7rem] font-bold  leading-[1.5rem] md:text-[0.8rem] 
                                  md:leading-[1.5rem] xxl:max-w-[55.875rem] xxl:text-[0.9rem]'>Dorcas Samuel</p>
                                  <span className='flex'>
                                    <p className='max-w-[48.875rem] text-[0.7rem] font-medium leading-[1.5rem] text-gray-400 md:text-[0.8rem]
                                     md:leading-[1.5rem] xxl:max-w-[55.875rem] xxl:text-[0.9rem]'>Complete</p>
                                     <p className='ml-2 max-w-[48.875rem] text-[0.7rem] font-medium leading-[1.5rem] text-gray-400 md:text-[0.8rem]
                                     md:leading-[1.5rem] xxl:max-w-[55.875rem] xxl:text-[0.9rem]'>HNG9 (2025)</p>
                                  </span>
                             </div>
                        </div>
                  </div>

                </div>
                {/* 6 */}
                <div className='min-w-0 shrink-0 grow-0 pl-4 basis-[100%] md:basis-[33.3%]'>
                  <div className='flex h-full flex-col justify-between bg-white rounded-[1rem] border border-[#f2f2f2] px-8 py-6 shadow'>
                        <div className='flex flex-col'>
                            <p className='font-[700]'>Superb!</p>
                              <p className='my-3 mt-3 max-w-[48.875rem] text-[0.7rem] font-[500] leading-[1.5rem] md:text-[0.8rem] md:leading[1.5rem] xxl:max-w-[55.875rem] xxl:text-[0.9rem]'>
                                “I am excited to share my experience as a backend developer in the HNGX internship and how it led to my career breakthrough. As a backend developer, I was looking for an opportunity to sharpen my skills and gain practical experience. The HNGX internship provided that and so much more. ”
                                </p>

                              
                        </div>
                        <div className='mt-5 flex gap-x-4'>
                             <img src={model5} className='w-30 h-30  h-max w-max'/>
                             <div className='flex flex-col'>
                                  <p className='max-w-[48.875rem] text-[0.7rem] font-bold  leading-[1.5rem] md:text-[0.8rem] 
                                  md:leading-[1.5rem] xxl:max-w-[55.875rem] xxl:text-[0.9rem]'>Dorcas Samuel</p>
                                  <span className='flex'>
                                    <p className='max-w-[48.875rem] text-[0.7rem] font-medium leading-[1.5rem] text-gray-400 md:text-[0.8rem]
                                     md:leading-[1.5rem] xxl:max-w-[55.875rem] xxl:text-[0.9rem]'>Complete</p>
                                     <p className='ml-2 max-w-[48.875rem] text-[0.7rem] font-medium leading-[1.5rem] text-gray-400 md:text-[0.8rem]
                                     md:leading-[1.5rem] xxl:max-w-[55.875rem] xxl:text-[0.9rem]'>HNG9 (2025)</p>
                                  </span>
                             </div>
                             
                        </div>
                  </div>

                </div>
                {/* 7 */}
                 <div className='min-w-0 shrink-0 grow-0 pl-4 basis-[100%] md:basis-[33.3%]'>
                  <div className='flex h-full flex-col justify-betweenbg-white rounded-[1rem] border border-[#f2f2f2] px-8 py-6 shadow'>
                        <div className='flex flex-col'>
                            <p className='font-[700]'>Superb!</p>
                              <p className='my-3 mt-3 max-w-[48.875rem] text-[0.7rem] font-[500] leading-[1.5rem] md:text-[0.8rem] md:leading[1.5rem] xxl:max-w-[55.875rem] xxl:text-[0.9rem]'>
                                “I am excited to share my experience as a backend developer in the HNGX internship and how it led to my career breakthrough. As a backend developer, I was looking for an opportunity to sharpen my skills and gain practical experience. The HNGX internship provided that and so much more. ”
                                </p>

                              
                        </div>
                        <div className='mt-5 flex gap-x-4'>
                             <img src={model6} className='w-30 h-30  h-max w-max'/>
                             <div className='flex flex-col'>
                                  <p className='max-w-[48.875rem] text-[0.7rem] font-bold  leading-[1.5rem] md:text-[0.8rem] 
                                  md:leading-[1.5rem] xxl:max-w-[55.875rem] xxl:text-[0.9rem]'>Dorcas Samuel</p>
                                  <span className='flex'>
                                    <p className='max-w-[48.875rem] text-[0.7rem] font-medium leading-[1.5rem] text-gray-400 md:text-[0.8rem]
                                     md:leading-[1.5rem] xxl:max-w-[55.875rem] xxl:text-[0.9rem]'>Complete</p>
                                     <p className='ml-2 max-w-[48.875rem] text-[0.7rem] font-medium leading-[1.5rem] text-gray-400 md:text-[0.8rem]
                                     md:leading-[1.5rem] xxl:max-w-[55.875rem] xxl:text-[0.9rem]'>HNG9 (2025)</p>
                                  </span>
                             </div>
                        </div>
                  </div>

                </div>
                {/* 8 */}
                 <div className='min-w-0 shrink-0 grow-0 pl-4 basis-[100%] md:basis-[33.3%]'>
                  <div className='flex h-full flex-col justify-between bg-white rounded-[1rem] border border-[#f2f2f2] px-8 py-6 shadow'>
                        <div className='flex flex-col'>
                            <p className='font-[700]'>Superb!</p>
                              <p className='my-3 mt-3 max-w-[48.875rem] text-[0.7rem] font-[500] leading-[1.5rem] md:text-[0.8rem] md:leading[1.5rem] xxl:max-w-[55.875rem] xxl:text-[0.9rem]'>
                                “I am excited to share my experience as a backend developer in the HNGX internship and how it led to my career breakthrough. As a backend developer, I was looking for an opportunity to sharpen my skills and gain practical experience. The HNGX internship provided that and so much more. ”
                                </p>

                              
                        </div>
                        <div className='mt-5 flex gap-x-4'>
                             <img src={model7} className='w-30 h-30  h-max w-max'/>
                             <div className='flex flex-col'>
                                  <p className='max-w-[48.875rem] text-[0.7rem] font-bold  leading-[1.5rem] md:text-[0.8rem] 
                                  md:leading-[1.5rem] xxl:max-w-[55.875rem] xxl:text-[0.9rem]'>Dorcas Samuel</p>
                                  <span className='flex'>
                                    <p className='max-w-[48.875rem] text-[0.7rem] font-medium leading-[1.5rem] text-gray-400 md:text-[0.8rem]
                                     md:leading-[1.5rem] xxl:max-w-[55.875rem] xxl:text-[0.9rem]'>Complete</p>
                                     <p className='ml-2 max-w-[48.875rem] text-[0.7rem] font-medium leading-[1.5rem] text-gray-400 md:text-[0.8rem]
                                     md:leading-[1.5rem] xxl:max-w-[55.875rem] xxl:text-[0.9rem]'>HNG9 (2025)</p>
                                  </span>
                             </div>
                        </div>
                  </div>

                </div>
             </div>
          </div>
            
            <div className="absolute -bottom-20 right-2 flex max-w-max items-center justify-between z-10">
              <div className="flex w-full justify-center items-center mt-16 mb-2">
          <button onClick={handlePrev} disabled={currentCard === 0}
            className="inline-flex items-center justify-center text-sm font-medium ring-offset-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 hover:scale-105 mr-3 h-14 w-14 rounded-full border border-black bg-white !fill-black text-black hover:bg-black hover:text-white">
            <svg width="18" height="13" className="h-4 w-4 fill-current" viewBox="0 0 18 13" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M6.66016 12.9282V8.12822H17.3642L17.4002 5.71622H6.66016V0.928223L0.660156 6.92822L6.66016 12.9282Z" fill="inherit">
              </path>
            </svg>
            <span className="sr-only">Previous slide</span>
          </button>
          <button onClick={handleNext} disabled={currentCard === totalCards - 1}
            className="inline-flex items-center justify-center text-sm font-medium ring-offset-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 hover:scale-105 h-14 w-14 rounded-full border border-black bg-white !fill-black text-black hover:bg-black hover:text-white">
            <svg width="18" height="13" className="h-4 w-4 fill-current" viewBox="0 0 18 13" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M11.3398 12.9282V8.12822H0.635843L0.599844 5.71622H11.3398V0.928223L17.3398 6.92822L11.3398 12.9282Z" fill="inherit"></path>
            </svg>
            <span className="sr-only">Next slide</span>
          </button>
        </div>
            </div>
        </div>

      </div>
      </section>

      {/* Final CTAI button */}
      
      <section className="w-full px-4 sm:px-12 md:px-26">
  <div
    className="max-w-[1450px] mx-auto bg-[#E8F0FC] rounded-2xl mt-10 md:mt-20 px-2 lg:px-10 text-center py-10 md:py-20"
    style={{
      backgroundImage: `url(${learnbadge})`,
      backgroundPosition: "top left",
      backgroundSize: "cover",
      backgroundRepeat: "no-repeat",
    }}
  >
    <div className="flex flex-col md:flex-row items-center justify-between  gap-8 ">
      <div className="text-left  md:text-left space-y-6 max-w-xl md:max-w-2xl px-4 md:px-0">
        <h1 className="text-3xl md:text-5xl font-bold text-[#22223B] leading-tight mb-4">
          Support a Techie by gifting<br />
          them HNG Internship
        </h1>
        <p className="text-base md:text-lg font-light text-[#22223B] mb-6">
          Help a budding techie kickstart their career journey with the invaluable experience of an HNG Internship. By giving them this opportunity, you're not just offering a chance to learn but also to grow professionally in a supportive and dynamic environment.
        </p>
        <a href="#" className="inline-block bg-[#1CB1FF] text-white font-light rounded-full px-4 py-3 text-sm shadow hover:bg-[#009FE3] transition">
          Check it out &rarr;
        </a>
      </div>
      {/* Right side content */}
      <div className="relative z-10 flex justify-center md:justify-end w-full md:w-[50%]">
        <img
          src={gift1}
          alt="gift"
          className="h-72 w-72 md:h-[390px] md:w-[560px] object-contain"
          style={{ color: "transparent" }}
        />
      </div>
      
    </div>
  </div>
</section>














    </section>
  )
}

export default Hnginternship