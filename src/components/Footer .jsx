const Footer = () => {
  return (
    <footer className="bg-slate-700 text-white font-serif text-lg">
      <div className="container mx-auto py-12 px-9">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          {/* LOCATION */}
          <div>
            <h3 className="text-xl font-bold mb-4">LOCATION</h3>
            <p>2215 John Daniel Drive</p>
            <p>Clark, MO 65243</p>
          </div>

          {/* AROUND THE WEB */}
          <div>
            <h3 className="text-xl font-bold mb-4">AROUND THE WEB</h3>
            <div className="flex justify-center space-x-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 border-2 rounded-full flex items-center justify-center hover:bg-white hover:text-slate-700 transition-colors duration-300"
              >
                <i className="fab fa-facebook-f"></i>
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 border-2 rounded-full flex items-center justify-center hover:bg-white hover:text-slate-700 transition-colors duration-300"
              >
                <i className="fab fa-twitter"></i>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 border-2 rounded-full flex items-center justify-center hover:bg-white hover:text-slate-700 transition-colors duration-300"
              >
                <i className="fab fa-linkedin-in"></i>
              </a>
              <a
                href="/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 border-2 rounded-full flex items-center justify-center hover:bg-white hover:text-slate-700 transition-colors duration-300"
              >
                <i className="fas fa-globe"></i>
              </a>
            </div>
          </div>

          {/* ABOUT FREELANCER */}
          <div>
            <h3 className="text-xl font-bold mb-4">ABOUT FREELANCER</h3>
            <p>Freelance is a free to use, licensed Bootstrap theme created by Route</p>
          </div>
        </div>
      </div>

      {/* COPYRIGHT */}
      <div className="bg-slate-900 py-5 text-center">
        <p>Copyright © Your Website 2021</p>
      </div>
    </footer>
  );
};

export default Footer;
