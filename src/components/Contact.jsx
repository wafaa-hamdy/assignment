
const Contact = () => {
    return (
      <div className="container mx-auto py-16 pt-28 ">
        <h2 className="text-4xl font-bold text-center mb-4 font-serif">CONTACT SECTION</h2>
        <div className="flex items-center justify-center space-x-2 mb-8">
          <div className="w-36 h-0.5 bg-slate-800"></div>
          <span className="text-2xl">★</span>
          <div className="w-36 h-0.5 bg-slate-800"></div>
        </div>
        
        <form className="max-w-2xl mx-auto space-y-6 p-4">
          <div>
            <input 
              type="text"
              placeholder="userName"
              className="w-full p-3 border-b-2 border-gray-300 focus:border-emerald-400 outline-none"
            />
          </div>
          <div>
            <input 
              type="number"
              placeholder="userAge"
              className="w-full p-3 border-b-2 border-gray-300 focus:border-emerald-400 outline-none"
            />
          </div>
          <div>
            <input 
              type="email"
              placeholder="userEmail"
              className="w-full p-3 border-b-2 border-gray-300 focus:border-emerald-400 outline-none"
            />
          </div>
          <div>
            <input 
              type="password"
              placeholder="userPassword"
              className="w-full p-3 border-b-2 border-gray-300 focus:border-emerald-400 outline-none"
            />
          </div>
          <button 
            type="submit"
            className= " font-serif  text-xl bg-emerald-400 text-white px-6 py-3 rounded hover:bg-emerald-600 transition-colors duration-1000 "
          >
            send Message
          </button>
        </form>
      </div>
    )
  }
  
  export default Contact