

const About = () => {
    return (
      <div className="min-h-screen bg-emerald-400 flex items-center justify-center text-white py-16 pt-24">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-4 font-serif">ABOUT COMPONENT</h2>
          <div className="flex items-center justify-center space-x-2 mb-8">
            <div className="w-32 h-0.5 bg-white"></div>
            <span className="text-2xl">★</span>
            <div className="w-32 h-0.5 bg-white"></div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-9 max-w-4xl mx-auto text-2xl font-thin ">
            <p>
              Freelancer is a free bootstrap theme created by Route. 
              The download includes the complete source files including HTML, CSS,
               and JavaScript as well as optional SASS stylesheets for easy customization.
            </p>
            <p>
              Freelancer is a free bootstrap theme created by Route. 
              The download includes the complete source files including HTML, CSS, 
              and JavaScript as well as optional SASS stylesheets for easy customization.
            </p>
          </div>
        </div>
      </div>
    )
  }
  
  export default About