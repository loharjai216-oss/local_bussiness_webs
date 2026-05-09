import { MessageCircle, PhoneCall } from 'lucide-react';

export default function FloatingActions() {
  return (
    <div className="fixed bottom-6 right-6 flex flex-col space-y-4 z-50">
      <a href="tel:+919876543210" className="bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-full shadow-2xl transition-transform hover:scale-110 flex items-center justify-center">
        <PhoneCall size={24} />
      </a>
      <a href="https://wa.me/919876543210" target="_blank" rel="noreferrer" className="bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-2xl transition-transform hover:scale-110 flex items-center justify-center">
        <MessageCircle size={24} />
      </a>
    </div>
  );
}
