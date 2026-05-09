import { MapPin, Phone, Mail } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-black text-gym-dark mb-4">Ready to Change Your Life? Let’s Talk.</h2>
          <div className="h-1 w-20 bg-gym-accent mx-auto mb-6"></div>
          <p className="text-lg text-gym-gray font-medium">
            Don't put your health on hold. Visit us, drop a message, or call our expert trainers today to start your transformation journey.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Information & Map placeholder */}
          <div className="bg-gym-light p-8 rounded-lg shadow-lg">
            <h3 className="text-2xl font-bold text-gym-dark mb-6">Contact Information</h3>
            <div className="space-y-6 mb-8">
              <div className="flex items-center text-gym-gray">
                <MapPin className="text-gym-accent mr-4" size={24} />
                <span>123 Fitness Avenue, City Center</span>
              </div>
              <div className="flex items-center text-gym-gray">
                <Phone className="text-gym-accent mr-4" size={24} />
                <span>+91 98765 43210</span>
              </div>
              <div className="flex items-center text-gym-gray">
                <Mail className="text-gym-accent mr-4" size={24} />
                <span>info@fabthegym.com</span>
              </div>
            </div>
            
            <div className="w-full h-64 bg-gray-200 flex items-center justify-center rounded-lg relative overflow-hidden shadow-sm">
              <img 
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2074&auto=format&fit=crop" 
                alt="Map Placeholder" 
                className="absolute inset-0 w-full h-full object-cover opacity-50"
              />
              <div className="relative z-10 bg-white/90 p-3 rounded font-bold text-gym-dark shadow-md">
                Google Maps Frame Placeholder
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="bg-white p-8 rounded-lg shadow-xl border border-gray-100">
            <h3 className="text-2xl font-bold text-gym-dark mb-6">Send Us A Message</h3>
            <form className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gym-gray mb-2">Full Name</label>
                <input type="text" className="w-full px-4 py-3 bg-gym-light border border-gray-200 rounded-sm focus:outline-none focus:border-gym-accent focus:ring-1 focus:ring-gym-accent transition-colors" placeholder="John Doe" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gym-gray mb-2">Phone Number</label>
                <input type="tel" className="w-full px-4 py-3 bg-gym-light border border-gray-200 rounded-sm focus:outline-none focus:border-gym-accent focus:ring-1 focus:ring-gym-accent transition-colors" placeholder="+91 00000 00000" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gym-gray mb-2">Your Fitness Goal</label>
                <select className="w-full px-4 py-3 bg-gym-light border border-gray-200 rounded-sm focus:outline-none focus:border-gym-accent focus:ring-1 focus:ring-gym-accent transition-colors">
                  <option>Weight Loss</option>
                  <option>Muscle Gain</option>
                  <option>Competition Prep</option>
                  <option>General Fitness</option>
                </select>
              </div>
              <button type="button" className="w-full bg-gym-dark hover:bg-black text-white font-bold py-4 rounded-sm transition-colors shadow-lg">
                Claim Free Consultation
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
