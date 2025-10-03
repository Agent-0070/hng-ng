import cntact1 from '../assets/img/contactpage1.webp';
import background2 from '../assets/img/Learnbadge.png'
import arrow from '../assets/img/angle.png';



const ContactHiring = () => {
  return (
    <section className='w-full'>
       <div className="relative min-h-[50vh] w-full bg-[#E8F0FC]  rounded-xl">
        {/* Overlay image at right bottom, reduced width */}
        <img
          src={background2}
          alt="background overlay"
          className="absolute -right-20 bottom-0 w-347 h-auto object-contain pointer-events-none z-0"
      />
      <div className='flex flex-col md:flex-row justify-between md:px-35 px-5 py- gap-10'>
        <div className='md:max-w-[500px] max-w-[450px] md:mt-32 mt-10'>
            <p className='text-ssm text-[#00AFFF] font-[450] mb-5 '>HIRING?</p>
            <div className='md:max-w-[450px] mb-5'>
                <h2 className='md:text-5xl text-4xl font-bold md:font-[650]'>Looking to hire Talents from HNG?</h2>
                 </div>
                 <div className='md:max-w-[450px]'>
                <p className='text-gray-700 text-ssm font-[450]'>Considering hiring from HNG's talent pool but unsure how it works or if it's the right fit for your brand? Contact us for personalized guidance!</p>

            </div>
           
        </div>

        {/* second flex */}
        <div className='[]'>
            <img src={cntact1} alt='contact image' className='relative w-167 md:h-125 h-76 z-0' />
        </div>
      </div>
      </div>

          {/* input section of contact form */}
      <div className='flex justify-center '>
        
          <div className='md:max-w-[850px] w-full px-12 md:pb-65 pb-35'>
            <form className='bg-white  rounded-xl md:py-8 md:px-10 px-6 py-8 -mt-16 relative z-10'>
              <div className='flex justify-left mb-8'>
              <div className='inline-flex items-center gap-2 '>
             <span className='text-xl font-[550]'>Contact Us</span>
              <img src={arrow} alt='arrow' className='w-2.5 h-2' />
              <span className='text-xl font-[450]'>Hiring</span>
           </div>
            </div>
              <div className='md:flex md:space-x-6'>
                <div className='mb-4 md:mb-0 md:flex-1'>
                  <label className="block w-full font-light">Full Name (Surname First)</label>
                  <input type='text' placeholder='Enter your Full Name'  className='w-full border border-[#00AFFF] text-sm text-gray-500 font-light rounded-md p-3 mt-2 mb-5
                   focus:outline-none  focus:ring-[#00AFFF]' />

                </div>

                {/* second input */}
                <div className='flex-1'>
                  <label className="block w-full font-light">Email Address*</label>
                  <input type='text' placeholder='Enter your Email Address' className='w-full border border-[#00AFFF] text-gray-500 text-sm font-light rounded-md p-3 mt-2 mb-5
                   focus:outline-none  focus:ring-[#00AFFF]' />
                </div>
              </div>
              <div className='mt-5 md:mb-5 mb-8'>
                  <div className='space-y-2 text-start'>
                  <label className="block w-full font-light">What’s your message?</label>
                  <textarea className="w-full md:h-50 h-35 border rounded-md p-2 mt-1 border-[#00AFFF]  text-sm text-gray-950 font-light focus:outline-none focus:ring-[#00AFFF]" rows={5} placeholder="Hi I'd like to hire talents for my next project, but i'm not sure how it works..."></textarea>
                  </div>
                </div>
              {/* button */}
              <div className='flex justify-end'>
                <button type='submit' className='text-sm rounded-full font-light px-12 md:px-24 py-2 bg-[#B1B9C5] text-white'>Send Message</button>
              </div>
            </form>
                 
      
          </div>
      
</div>
      

    </section>
  )
}

export default ContactHiring