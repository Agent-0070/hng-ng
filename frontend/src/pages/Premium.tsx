import background2 from '../assets/img/Learnbadge.png'
import hero1 from '../assets/img/intern-hero-1.webp';
import hero2 from '../assets/img/intern-hero-2.webp';
import hero3 from '../assets/img/intern-hero-3.webp';
import { useState, useEffect } from 'react';
import anglepng from '../assets/img/angle.png';
import checkMark from '../assets/img/check-mark.png';
import logoo from '../assets/img/logoo.svg';
import badgenet from '../assets/img/badgenet.svg';
import herobadge from '../assets/img/herobadge.png';
import { Link } from 'react-router-dom';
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
import modellearn from '../assets/img/modellearn.webp';
import { motion } from 'framer-motion';
import testvid from '../assets/img/testvid.mp4';
import rocket1 from '../assets/img/swag-jobs-2.svg';
import rocket2 from '../assets/img/swag-jobs-3.svg';
import rocket3 from '../assets/img/swag-jobs-4.svg';
import rightArrow from '../assets/img/rightArrow.png';
import downarrow from '../assets/img/downarrow.png';
import bottomBgImage from '../assets/img/rev-bg.png';

const Premium = () => {
  const heroImages = [hero1, hero2, hero3];
  const [currentHero, setCurrentHero] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentHero((prev) => (prev + 1) % heroImages.length);
    }, 7000); // Change every 7 seconds
    return () => clearInterval(interval);
  }, []);

  const premiumCards = [
    {
      number: '1',
      title: 'Network with the best',
      desc: 'Make friends, find mentors, and connect with a diverse group of developers, designers, video editors, and more from our network of finalists.',
    },
    {
      number: '2',
      title: 'Daily job offers',
      desc: 'We scan the web to find job offers for techies across local and international companies. These are posted daily in our slack channel.',
    },
    {
      number: '3',
      title: 'Online events for techies',
      desc: 'We do weekly interviews with top techies, events to test your knowledge and win, interesting discussions about the latest tech news, free CV reviews, and mock interviews where you can practise your skills.',
    },
  ];

  return (
    <section>
  <div className="relative min-h-[80vh] w-full bg-[#00AFFF]">
      {/* Overlay image at right bottom, reduced width */}
      <img
        src={background2}
        alt="background overlay"
        className="absolute -right-20 bottom-0 w-275 h-auto object-contain pointer-events-none z-0"
      />
      {/* Decorative badge on section background, right side above logo */}
      
      {/* Your content goes here */}
      <div className="relative z-10 flex flex-col md:flex-row justify-between items-center max-w-[95rem] mx-auto px-9 pt-16 ">
  <div className="flex-1 flex flex-col items-start justify-start text-left mt-2 md:mt-0 w-full" style={{maxWidth: 'none'}}>
          <div className="inline-flex items-center bg-white px-4 py-1 rounded-full mb-4 font-light ">
            <span className="text-sm md:text-base">HNG</span>
            <img src={anglepng} alt="HNG Internship" className="h-2 w-2 mx-1" />
            <span className="font-light text-sm md:text-base">Premium</span>
          </div>
          <div className="w-full max-w-none md:max-w-[900px] lg:max-w-[1200px]">
            <h1 className="text-3xl md:text-6xl font-bold text-white mb-8">Expand Your Horizons with HNG Network.</h1>
            <p className='text-ssm md:text-ssm text-white font-light mb-4'> Success is not just about what you know, but also about who you know. HNG<br/>
              Premium Network connects you to the top techies, allows you grow your career <br/>
               and collaborate with others. Don't work alone. <br/></p>
              
          </div>
          <div>
            <Link to="/register" className="mt-6 inline-block shadow-[-31px_-25px_45px_-9px_#00000027] bg-white px-6 md:py-6 py-3
              rounded-xl hover:bg-gray-100 transition font-light text-ssm md:text-ssm">Join the network
              
            </Link>
          </div>
        </div>
        <div className="-mt-20 md:mt-0">
          <div className="relative flex items-center justify-center w-full h-full">
            <img src={badgenet} alt="badge net" className="absolute left-47 -bottom-20 -translate-x-1/2 w-102 h-122 md:w-122 md:h-132 md:-bottom-36 md:left-60 object-contain z-30 pointer-events-none" />
              <img src={logoo} alt="hiretalent-logo" className="h-166 w-116 md:h-166 md:w-136 mx-1" />
                <img src={herobadge} alt="hero badge" className="absolute right-0 top-30 w-25 h-25 md:top-5 md:w-42 md:h-42 object-contain z-30 pointer-events-none" />
              <img src={heroImages[currentHero]} alt="hero overlay" className="absolute top-79 left-[41%] -translate-x-1/2 -translate-y-1/2 h-90 w-116 md:h-106 md:w-156 object-cover transition-all duration-500" style={{zIndex: 2}} />
          </div>
        </div>
      </div>
    </div>


      {/* Additional content below the hero section */}
    <div className='w-full px-4 md:px-26 flex justify-between mx-auto pt-8 md:pt-12'>
      <div className='md:max-w-3xl md:pr-16'>
        <h2 className='text-sm font-light md:text-lg mb-4 font-light text-[#B0B0B0]'>TALENTS IN HNG NETWORK WORK IN TOP COMPANIES...</h2>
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
      {/* next section */}
       <section className='w-full'>
        <div className='max-w-[100rem] mx-auto px-6 md:px-18 py-12 md:py-20 text-center'>
          <div className='flex flex-col md:flex-row justify-between gap-4 md:gap-8'>
             <div className='flex-1'>
               <img src={modellearn} alt='modern image' className='w-full md:h-200 rounded-xl' />
             </div>

             {/* Right: Cards */}
    <div className="flex-1 text-left">
      <h2 className="text-3xl md:text-4xl font-bold text-[#22223B] mb-2">
        Why should I join HNG Premium<br/> Network?
      </h2>
      <p className="text-base font-[400] text-[#22223B] mb-8 ">
        Join our online Slack workspace to build your network with other techies <br/>through our weekly events.
      </p>
      <div className="flex flex-col gap-6">
        {premiumCards.map((card, idx) => (
          <motion.div
            key={card.number}
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.7 }}
            transition={{ duration: 0.7, delay: idx * 0.2 }}
            className="flex items-start gap-4"
          >
            <p className="border border-[#01AEFF] py-1 px-3 text-base font-light rounded h-8 w-8 flex items-center justify-center">{card.number}</p>
            <div className="flex-1 border border-[#01AEFF] rounded-xl bg-white shadow-sm px-4 pt-7 pb-2">
              <h3 className="font-bold text-ssm mb-4">{card.title}</h3>
              <p className="text-base font-light text-gray-600">{card.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
          </div>

        </div>
         
       </section>

        {/* video section */}
      <section className='w-full'>
        <div className='max-w-[100rem] mx-auto px-6 md:px-18 py-12 md:py-20 '>
            <div className='max-w-5xl mx-auto mb-8 text-center'>
              <h2 className="text-2xl md:text-4xl font-bold text-[#1A2236] mb-4">
      The Power Of HNG Network!
    </h2>
    <p className="text-sm md:text-ssm text-[#22223B] font-[400] mb-8 ">
      With HNG Network, You gain access to remote job offers, tech talks, coding gigs, annual meetups, networking opportunities, and engaging discussions. Join our supportive community of tech enthusiasts and experts to grow your career and knowledge.
    </p>
            </div>
            <div className='flex flex-col w-full'>
              <video src={testvid} className="h-[300px] w-full rounded-[20px] object-cover 
              object-bottom md:h-[550px] h-[300px]" width="840px" height="167px" controls
              ></video>
              <div className='mt-5'>
                <h2 className='text-ssm font-bold mb-2.5'>Hafizah</h2>
                <p className='text-sm font-light'>Product Testing, HNG 11</p>
              </div>
            </div>
          </div>

      </section>

      {/* Call to action section */}
     <section className="w-full py-20 bg-white">
      <div className='max-w-6xl mx-auto text-center justify-center px-6 md:px-18'>
         <h2 className='text-3xl md:text-4xl font-semibold mb-4'>HNG Premium Community</h2>
         <p className='text-sm md:text-base text-gray-700 mb-9'>HNG Premium is a new community on Slack by HNG Tech designed to accelerate your career progression as a tech talent.</p>
      </div>

      {/*card section */}
     <div className='max-w-[97rem] mx-auto px-4 md:px-18 '>
      <div className='grid grid-cols-1 md:grid-cols-3 lg-grid-cols-3 gap-0 '>
         {/* Card 1 */}
         <div className=' px-10 pt-10 pb-14 text-left md:rounded-bl-[20px] rounded-tl-[20px] bg-[#F2FAFC]'>
          <div className='mb-7 bg-[#93C5FD] rounded-full w-20 h-20'>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-network w-20 h-20 ">
              <rect x="16" y="16" width="6" height="6" rx="1"></rect><rect x="2" y="16" width="6" height="6" rx="1"></rect><rect x="9" 
            y="2" width="6" height="6" rx="1"></rect><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"></path><path d="M12 12V8"></path></svg>
          </div>
               
               <div className=''>
                <h2 className='text-2xl font-bold mb-7'>Network with other HNG<br/> finalists</h2>
                <p className='text-ssm font-light'>Network with other HNG finalists and stay ahead through mock interviews, webinars, and CV reviews.</p>
               </div>
         </div>
          {/* Card 2 */}
           <div className='px-10 pt-10 pb-14 text-left bg-[#BAF4E6]'>
          <div className='mb-7 bg-[#86EFAC] rounded-full w-20 h-20 flex items-center justify-center'>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
             stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-glasses w-20 h-20"><circle cx="6" 
             cy="15" r="4"></circle><circle cx="18" cy="15" r="4"></circle><path 
            d="M14 15a2 2 0 0 0-2-2 2 2 0 0 0-2 2"></path><path d="M2.5 13 5 7c.7-1.3 1.4-2 3-2"></path><path d="M21.5 13 19 7c-.7-1.3-1.5-2-3-2"></path></svg>
          </div>
               
               <div className=''>
                <h2 className='text-2xl font-bold mb-7'>Access exclusive opportunities</h2>
                <p className='text-ssm font-light'>Access exclusive opportunities like certificates, reference letters, and the latest job openings.</p>
               </div>
         </div>
          {/* Card 3 */}
          <div className=' px-10 pt-10 pb-14 text-left rounded-br-[20px] md:rounded-tr-[20px]   bg-[#F9E0F3]'>
          <div className='mb-7 bg-[#D7B5FE] rounded-full w-20 h-20 flex items-center justify-center'>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" 
            stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" 
            className="lucide lucide-waypoints w-20 h-20"><circle cx="12" cy="4.5" r="2.5"></circle><path d="m10.2 6.3-3.9 3.9">
              </path><circle cx="4.5" cy="12" r="2.5"></circle><path d="M7 12h10"></path><circle cx="19.5" cy="12" r="2.5"></circle><path d="m13.8 17.7 3.9-3.9">
              </path><circle cx="12" cy="19.5" r="2.5"></circle></svg>
          </div>
               
               <div className=''>
                <h2 className='text-2xl font-bold mb-7'>Collaborate on projects</h2>
                <p className='text-ssm font-light'>Collaborate on projects with other like-minded individuals and expand your skill set.</p>
               </div>
         </div>
      </div>
     </div>





</section>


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



     {/*Next section */}

     <section className='w-full bg-[#01AEFF]'> 
     <div className='flex flex-col md:flex-row justify-between max-w-[93rem] mx-auto px-6 py-16 md:py-25 text-left items-center md:items-start'>
        <div className='flex-1 max-w-[600px] text-white'>
          <div className='md:max-w-2xl'>
            <h2 className='text-3xl md:text-5xl font-bold mb-6'>Every tech talent needs a Network!</h2>
          </div>
          <h2 className='md:text-ssm font-bold mb-4'>Why not join HNG Network then?</h2>
          <div className="flex flex-row items-start gap-4">
            <img src={checkMark} alt="check mark" className="w-7 h-7 mt-" />
            <div className="flex flex-col">
              <h1 className="font-semibold text-sm md:text-ssm">Insightful discussions with seasoned tech expects.</h1>
              
            </div>
          </div>
           <div className="flex flex-row items-start gap-4">
            <img src={checkMark} alt="check mark" className="w-7 h-7 mt-" />
            <div className="flex flex-col">
              <h1 className="font-semibold text-sm md:text-ssm">Tailored gigs for portfolio expansion and career growth.</h1>
              
            </div>
          </div>
           <div className="flex flex-row items-start gap-4">
            <img src={checkMark} alt="check mark" className="w-7 h-7 mt-" />
            <div className="flex flex-col">
              <h1 className="font-semibold text-sm md:text-ssm">Connect with like-professionals and experts at Annual Tech Meetups.</h1>
              
            </div>
          </div>
           <div className="flex flex-row items-start gap-4">
            <img src={checkMark} alt="check mark" className="w-7 h-7 mt-" />
            <div className="flex flex-col">
              <h1 className="font-semibold text-sm md:text-ssm">And more.</h1>

            </div>
          </div>
        </div>
        {/* Right side: Join button */}
        <div className='flex-1 md:max-w-[700px] w-full mt-10 md:mt-10 bg-white rounded-xl'>
              <div className='p-10'>
                <h2 className='md:text-4xl text-xl font-[450] mb-6 text-[#01AEFF]'>Ready to revolutionize your network? <br/>Get Started!</h2>
                <Link to='/' className='bg-[#01AEFF] text-white py-2.5 px-4 rounded-xl font-light'>Join the Network for ₦7000</Link>
              </div>
        </div>
     </div>

     </section>

       {/* FAQ Section */}
      <div className='mmax-w-[85%] mx-auto mt-40 px-6 sm:px-4 md:px-30'>
        <div className='flex flex-col md:flex-row justify-between gap-10'>
          {/* Left: Heading, description, button */}
          <div className='md:w-1/2 mb-8 md:mb-0 flex flex-col items-start text-left'>
            <h2 className='text-3xl md:text-4xl font-bold mb-3'>Frequently Asked <br/> Questions</h2>
            <p className='md:text-ssm text-[15px] text-gray-700 mb-6'>Still have questions that aren't covered? Contact us today and get the answers you need.</p>
            <Link to="/contact" className="bg-[#01AEFF] text-white text-sm rounded-full px-3 py-3 hover:bg-gray-800 transition">Contact Us 
            <img src={rightArrow} alt="Arrow" className="inline-block h-4 w-4 ml-2 invert brightness-200" />
            </Link>
          </div>
              {/* Accordion Section */}
        <div className="max-w-5xl w-full space-y-4">
          {/* FAQ Item 1 */}
          <details className="bg-[#F2FAFC] rounded-xl p-3 shadow">
            <summary className="font-semibold text-lg cursor-pointer flex items-center justify-between text-left">
              <span className="text-left flex-1 md:text-ssm text-[14px] font-light ">What is HNG Premium Network?</span>
              <img src={downarrow} alt="Expand" className="w-5 h-5 ml-4" />
            </summary>
            <p className="mt-2 text-gray-700 text-sm font-light flex items-start text-left">HNG Premium Network is our pool of finalists, 
              non-finalists, and anyone else who signs up to access more tailored career-accelerating benefits as a tech talent.</p>
          </details>
          {/* FAQ Item 2 */}
          <details className="bg-[#F2FAFC] rounded-xl p-3 shadow">
            <summary className="font-semibold text-lg cursor-pointer flex items-center justify-between text-left">
              <span className="text-left flex-1 md:text-ssm text-[14px] font-light leading-tight">What are the benefits of joining the HNG Premium Network?</span>
              <img src={downarrow} alt="Expand" className="w-5 h-5 ml-4" />
            </summary>
            <p className="mt-2 text-gray-700 text-sm font-light flex items-start text-left">- Network with fellow tech 
              enthusiasts: Connect with a vibrant community of developers, designers, video editors, and more.</p>
              <p className="mt-2 text-gray-700 text-sm font-light flex items-start text-left">- Access exclusive opportunities: Access track certificates, reference letters,
                 latest job openings, and participate in mock interviews, and other exclusive virtual events.</p>
              <p className="mt-2 text-gray-700 text-sm font-light flex items-start text-left">- - Collaborate on projects: Find like-minded individuals
                 to team up with on exciting projects and expand your skill set.</p>
          </details>
          {/* FAQ Item 3 */}
          <details className="bg-[#F2FAFC] rounded-xl p-3 shadow">
            <summary className="font-semibold text-lg cursor-pointer flex items-center justify-between text-left">
              <span className="text-left flex-1 md:text-ssm text-[14px] font-light">What are the criteria to join the HNG Premium Network?</span>
              <img src={downarrow} alt="Expand" className="w-5 h-5 ml-4" />
            </summary>
            <p className="mt-2 text-gray-700 text-sm font-light text-left">
              - Anyone looking to accelerate their career as a tech talent and who’s ready for a new challenge.
            </p>
          </details>
        
        
        </div>
        </div>
      </div>

      {/* Bottom bg image */}
      <div className="relative mt-20">
        <img src={bottomBgImage} alt="Bottom Background" className="w-full h-auto" />
      </div>

    </section>
  )
}

export default Premium




