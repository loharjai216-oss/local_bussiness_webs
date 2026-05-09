export default function Hero() {
  return (
    <section id="home" className="relative min-h-[90vh] flex items-center justify-center pt-20">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat z-0" 
        style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop")' }}
      ></div>
      <div className="absolute inset-0 bg-white/80 z-10"></div>
      
      <div className="relative z-20 text-center px-4 max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-black text-gym-dark mb-6 tracking-tight leading-tight">
          Transform Your Body. <br/><span className="text-gym-accent">Elevate Your Life.</span>
        </h1>
        <p className="text-xl md:text-2xl text-gym-gray mb-10 font-medium max-w-3xl mx-auto">
          Expert training, custom diet plans, and guaranteed results. Whether you want to get fit, lose weight, or prepare for a competition—we are your ultimate fitness partners.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <a href="tel:+919876543210" className="px-8 py-4 bg-gym-accent text-white text-lg font-bold rounded-sm hover:bg-yellow-600 transition-all transform hover:scale-105 shadow-xl">
            Book Free Consultation
          </a>
          <a href="https://wa.me/919876543210" target="_blank" rel="noreferrer" className="px-8 py-4 bg-gym-dark text-white text-lg font-bold rounded-sm hover:bg-gray-800 transition-all transform hover:scale-105 shadow-xl">
            WhatsApp Us Now
          </a>
        </div>
      </div>
    </section>
  );
}
