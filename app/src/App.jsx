import React from 'react'
import Navbar from './components/NavBar'
import Homesection from './components/Homesection'
import Stat from './components/Stat'
import Service from './components/Service'
import Cardsection from './components/Cardsection'
import Cta from './components/Cta'
import CaseStudies from './components/caseStudies'
import ProcessBlock from './components/ProcessBlock'
import Teamcard from './components/TeamCards'
import Carousel from './components/Carosel'
import ContactCard from './components/ContactCard'
const App = () => {
  return (
    <div>
      <Navbar/>
      <Homesection />
      <Stat></Stat>
      <Service high="Services" text="At our digital marketing agency, we offer a range of services to help businesses grow and succeed online. These services include"/>
      <Cardsection/>
      <Cta/>
      <Service high="Case Studies" text="Explore Real-Life Examples of Our Proven Digital Marketing Success through Our Case Studies"/>
      <CaseStudies/>
      <Service high="Our Work" text="Step-by-Step Guide to Achieving Your Business Goals"/>
      <ProcessBlock/>
      <Service high="Team" text="Meet the skilled and experienced team behind our successful digital marketing strategies"/>
      <Teamcard/>
      <Service high="Testimonials" text="Hear from Our Satisfied Clients: Read Our Testimonials to Learn More about Our Digital Marketing Services"/>
       <Carousel/>
      <Service high="Contact Us" text="Connect with Us: Let's Discuss Your Digital Marketing Needs"/>
       <ContactCard/>
    </div>
  )
}

export default App
