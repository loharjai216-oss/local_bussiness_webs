export default function Footer() {
  return (
    <footer className="bg-gym-dark text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-8">
        <div>
          <span className="text-3xl font-black tracking-tighter block mb-4">FAB THE <span className="text-gym-accent">GYM</span></span>
          <p className="text-gray-400">Your ultimate fitness partner. We provide complete lifestyle transformations, expert coaching, and a supportive community.</p>
        </div>
        <div>
          <h4 className="font-bold text-lg mb-4 text-gym-accent">Quick Links</h4>
          <ul className="space-y-2 text-gray-400">
            <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
            <li><a href="#services" className="hover:text-white transition-colors">Our Services</a></li>
            <li><a href="#transformations" className="hover:text-white transition-colors">Success Stories</a></li>
            <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-lg mb-4 text-gym-accent">Hours</h4>
          <ul className="space-y-2 text-gray-400">
            <li>Monday - Saturday: 5:00 AM - 10:00 PM</li>
            <li>Sunday: Closed</li>
          </ul>
        </div>
      </div>
      <div className="mt-12 pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} fab the gym. All rights reserved.
      </div>
    </footer>
  );
}
