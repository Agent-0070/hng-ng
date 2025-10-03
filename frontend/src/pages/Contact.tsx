import background2 from '../assets/img/Learnbadge.png'
import rightarrow from '../assets/img/rightArrow.png';
import contactImage from '../assets/img/contactimage.webp';
import { Link } from 'react-router-dom';
import cntact1 from '../assets/img/contactpage1.webp';
import anglepng from '../assets/img/angle.png';
import happyimg from '../assets/img/happycontact.webp';
import image3 from '../assets/img/intern-hero-3.webp'
import contactimg2 from '../assets/img/contactimage2.webp';
import logo from '../assets/img/keep-logo.png';
import image4 from '../assets/img/inquiryimg.webp';
import twitterballs from '../assets/img/twitter-balls.png';
import ArrowRg from '../assets/img/ArrowRg.png';



const Contact = () => {
  return (
    <section className='w-full'>
           <div className="relative min-h-[50vh] w-full bg-[#00AFFF]">
        {/* Overlay image at right bottom, reduced width */}
        <img
          src={background2}
          alt="background overlay"
          className="absolute -right-60 bottom-0 w-297 h-auto object-contain pointer-events-none z-0"
      />
       <div className='flex flex-col md:flex-row justify-between  md:px-30 px-5 '>
                <div className='pt-20 max-w-[600px]'>
                     <div className="inline-flex items-center bg-white px-4 py-2 rounded-full mb-5 font-light ">
            <span className="text-sm md:text-sm">HNG</span>
            <img src={anglepng} alt="HNG Internship" className="h-1.5 w-2 mx-2" />
            <span className="font-light text-sm md:text-sm">Contact Us</span>
          </div>
            <div className='text-white'>
                <p className='text-6xl font-bold mb-3'>Hello.</p>
                <p className='text-6xl font-bold mb-3'>What can we help you with today?</p>
                <p className='font-light'>Do you have questions, require hands-on help or would you like to make inquires? Contact our support team or read through our FAQs.</p>
            </div>
                </div>

                {/* right side flex */}
                <div className='relative max-w-[400px] md:mt-22 md:mr-25 mr-4 '>
                  <img src={contactImage} alt='contact image' className='w-124 h-110 z-0' />
                </div>
       </div>
      </div>

      {/* next section */}
      <section className='md:max-w-8xl max-w-full mx-auto px-4 md:px-30 pt-16'>
          <div className='md:max-w-xl '>
            <h2 className='text-4xl mb-2 font-semibold'>Why would you like to contact Us?</h2>
            <p>Which of the following best fits your needs? We're all ears and ready to assist. Share your queries, ideas, or just drop a hello. Let's connect!</p>
          </div>

            {/* colored section */}
           <div className="relative min-h-[50vh] w-full bg-[#E8F0FC] mt-16 rounded-xl">
        {/* Overlay image at right bottom, reduced width */}
        <img
          src={background2}
          alt="background overlay"
          className="absolute -right-20 bottom-0 w-347 h-auto object-contain pointer-events-none z-0"
      />
      <div className='flex flex-col md:flex-row justify-between md:px-15 px-5 py- gap-10'>
        <div className='md:max-w-[500px] mt-12'>
            <p className='text-ssm text-[#00AFFF] font-[450] mb-5 '>HIRING?</p>
            <div className='md:max-w-[450px] mb-5'>
                <h2 className='md:text-5xl text-4xl font-bold md:font-[550]'>Looking to hire Talents from HNG?</h2>
                 </div>
                 <div className='md:max-w-[450px]'>
                <p className='text-gray-700 text-ssm font-light'>Considering hiring from HNG's talent pool but unsure how it works or if it's the right fit for your brand? Contact us for personalized guidance!</p>

            </div>
            <div className='flex flex-row gap md:mt-45 mt-3'>
              <Link to='/contacthiring'  className='text-[#00AFFF] text-ssm font-[500] underline'>Get in touch
                <span>
                  <img src={rightarrow} alt="right arrow" className='h-5 w-4 inline-block ml-2 invert brightness-200' />
                </span>
              </Link>
            </div>
        </div>

        {/* second flex */}
        <div className='[]'>
            <img src={cntact1} alt='contact image' className='relative w-187 md:h-135 h-76 z-0' />
        </div>
      </div>
      </div>
      </section>

      {/* certificate section */}
       <section className='md:max-w-8xl max-w-full mx-auto px-4 md:px-30 pt-4.5'>
            <div className='flex flex-col md:flex-row justify-between gap-4 '>
                 {/* left side */}
                 <div className='md:max-w-[500px] w-full bg-[#74E9DB] rounded-xl items-center flex justify-center'>
                      <img src={happyimg} alt="background overlay" className="md:w-full md:h-160" />
                 </div>
                  {/* right side */}
            <div className='md:max-w-full w-full  bg-[#D8FDF0] rounded-xl relative'>
                 {/* Overlay image at right bottom, reduced width */}
        <img
          src={background2}
          alt="background overlay"
          className="absolute -right-20 bottom-0 w-1500 h-auto object-contain pointer-events-none z-0"
      />
            <div className='md:max-w-[500px] md:px-9 md:pt-12 px-6 pt-6 pb-10 ' >
              <h2 className='text-[#00AFFF] font-[550] mb-6'>CERTIFICATE?</h2>
              <p className='text-black text-4xl font-[650] mb-5'>Do you require Assistance getting your HNG Certificate?</p>
              <p className='text-ssm text-gray-700 font-light'>Are you an HNG finalist or have you completed Stage 5 and need a certificate? Get in touch.</p>
              <div className='flex flex-row gap md:mt-12 mt-5'>
              <Link to='/contacthiring'  className='text-[#00AFFF] text-ssm font-[500] underline'>Get in touch
              <span>
                <img src={rightarrow} alt="right arrow" className='h-5 w-4 inline-block ml-2 invert brightness-200' />
              </span>
              </Link>
            </div>
            </div>
            </div>
            </div>
           
       </section>


   {/* fourth section */}

   <section className='md:max-w-8xl max-w-full mx-auto px-4 md:px-30 pt-4.5'>
          
            {/* colored section */}
           <div className="relative  w-full rounded-xl" style={{background: 'linear-gradient(to right, #E4F6F8,#E4F6F7, #C9CFF9)'}}>
        {/* Overlay image at right bottom, reduced width */}
        <img
          src={background2}
          alt="background overlay"
          className="absolute -right-20 bottom-0 w-347 h-auto object-contain pointer-events-none z-0"
      />
      <div className='flex flex-col md:flex-row justify-between md:px-15 px-5 py- gap-10'>
        <div className='md:max-w-[500px] mt-12'>
            <p className='text-ssm text-[#00AFFF] font-[450] mb-5 '>INTERNSHIP?</p>
            <div className='md:max-w-[450px] mb-5'>
                <h2 className='md:text-5xl text-3xl font-bold md:font-[650]'>Looking to apply to the next HNG internship cohort?</h2>
                 </div>
                 <div className='md:max-w-[450px]'>
                <p className='text-black  font-light'>Ready to join the next HNGi13 to test and refine your skills? Let's make it happen. Registration is ongoing!</p>

            </div>
            <div className='flex flex-row gap md:mt-40 mt-3'>
              <Link to='/contacthiring'  className='text-[#00AFFF] text-ssm font-[500] underline'>Apply Now!
              <span>
                <img src={rightarrow} alt="right arrow" className='h-5 w-4 inline-block ml-2 invert brightness-200' />
              </span>
              </Link>
            </div>
        </div>

        {/* second flex */}
        <div className='[]'>
            <img src={image3} alt='contact image' className='relative w-170 md:h-135 h-76 z-0' />
        </div>
      </div>
      </div>
      </section>

     {/*  fifty section */}
       <section className='md:max-w-8xl max-w-full h-auto mx-auto px-4 md:px-30 pt-4.5'>
            <div className='flex flex-col md:flex-row justify-between gap-4 '>
                 {/* left side */}
                 <div className='md:max-w-[500px] w-full bg-[#F4C1E9] rounded-tr-xl rounded-tl-xl items-center flex justify-center'>
                      <img src={contactimg2} alt="background overlay" className="md:w-full md:h-160" />
                 </div>
                  {/* right side */}
            <div className='md:max-w-full w-full h-auto rounded-xl px-6 md:px-10 relative' style={{background: 'linear-gradient(to right, #FCDDF5,#F4C1E8)'}}>
              <div className='md:max-w-[500px] mt-12'>
            <p className='text-ssm text-[#00AFFF] font-[450] mb-6 '>NEED A JOB?</p>
            <div className='md:max-w-[450px] mb-5'>
                <h2 className='md:text-5xl text-3xl font-bold md:font-[650] mb-6'>Looking for your next career move?</h2>
                 </div>
                 <div className='md:max-w-[450px]'>
                <p className='text-black font-light mb-6'>Keen to join our network of potential hires? Take the first step 
                  toward exciting opportunities with HNG.</p>

            </div>
            
            </div>
            <h1 className='text-[#00AFFF]'>More information will be coming soon, Please register for the internship for now.</h1>
            <div className='flex justify-center md:mt-12 mt-5 '>
              <img src={logo} alt='contact image' className='relative w-130 md:h-70 h-76 z-0' />
            </div>
            </div>
           </div>
       </section>


      {/* 6ix section */}
          <section className='md:max-w-8xl max-w-full mx-auto px-4 md:px-30 pt-4.5'>
          
            {/* colored section */}
           <div className="relative bg-[#E5F8EF] w-full rounded-xl" >
        {/* Overlay image at right bottom, reduced width */}
        <img
          src={background2}
          alt="background overlay"
          className="absolute -right-20 bottom-0 w-347 h-auto object-contain pointer-events-none z-0"
      />
      <div className='flex flex-col md:flex-row justify-between md:px-15 px-5 py- gap-10'>
        <div className='md:max-w-[500px] mt-12'>
            <p className='text-ssm text-[#00AFFF] font-[450] mb-5 '>INQUIRY?</p>
            <div className='md:max-w-[450px] mb-5'>
                <h2 className='md:text-5xl text-3xl font-bold md:font-[650]'>Have a question? Or just want to connect?</h2>
                 </div>
                 <div className='md:max-w-[450px]'>
                <p className='text-black  font-light'>Whether you have a burning question or simply want to connect, we're here to help. Feel free to reach out and we'll be happy to assist you!</p>

            </div>
            <div className='flex flex-row gap md:mt-40 mt-3'>
              <Link to='/'  className='text-[#00AFFF] text-ssm font-[500] underline'>Let's Chat!
              <span>
                <img src={rightarrow} alt="right arrow" className='h-5 w-4 inline-block ml-2 invert brightness-200' />
              </span>
              </Link>
            </div>
        </div>

        {/* second flex */}
        <div className='[]'>
            <img src={image4} alt='contact image' className='relative w-170 md:h-135 h-76 z-0' />
        </div>
      </div>
      </div>
      </section>

      
      {/* end section */}
      <section className='md:max-w-8xl max-w-full mx-4 px-6 md:mx-30 my-20 md:my-20 bg-[#00AFFF] rounded-xl'>
            <div className='flex flex-col md:flex-row justify-between py-10 md:pt-15 '>
              {/* left side */}
              <div className='md:max-w-[500px] w-full text-white md:px-9'>
                 <h1 className='text-ssm font-light mb-6'>SOCIAL MEDIA -</h1>
                 <p className='text-5xl font-[700] mb-4'>Connect with Us On Twitter!</p>
                 <p className='font-light mb-3.5'>Stay in the loop with all things HNG! Follow us on Twitter for the juiciest updates on 
                  what's brewing in the world of innovation and all the latest happenings with HNG.</p>
                  <div className='flex flex-row gap-2 '>
                    <p className='text-black rounded-full bg-white px-3.5 py-2.5 text-sm  '>Join Us on Twitter
                       <span>
                      <img src={ArrowRg} alt='rightarrow' className='h-4 w-4 inline-block ml-4' />
                    </span>
                    </p>
                    
                  </div>
              </div>
              {/* right side */}
              <div className='md:max-w-[500px] w-full md:mt-0 mt-6'>
                <img src={twitterballs} alt="background overlay" className="md:w-full md:h-75 " />
              </div> 
            </div> 
      </section>

    </section>
  )
}

export default Contact