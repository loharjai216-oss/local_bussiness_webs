import { Target, ShieldCheck, Dumbbell } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-black text-gym-dark mb-4">Your Goals Are Our Goals</h2>
          <div className="h-1 w-20 bg-gym-accent mx-auto mb-6"></div>
          <p className="text-lg text-gym-gray leading-relaxed font-medium">
            We believe that joining a gym shouldn’t feel like you are on your own. Most gyms just rent you equipment; we provide a complete lifestyle transformation. Our elite trainers treat your success as our own, offering unmatched guidance, discipline, and support.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          <div className="p-8 bg-gym-light border border-gray-100 rounded-lg hover:shadow-2xl transition-all transform hover:-translate-y-1 text-center">
            <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-md text-gym-accent">
              <Target size={40} />
            </div>
            <h3 className="text-2xl font-bold text-gym-dark mb-3">Blast Results</h3>
            <p className="text-gym-gray text-base">From beginners looking to get healthy to athletes prepping for the stage, we help you achieve explosive, guaranteed results safely.</p>
          </div>
          
          <div className="p-8 bg-gym-light border border-gray-100 rounded-lg hover:shadow-2xl transition-all transform hover:-translate-y-1 text-center">
            <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-md text-gym-accent">
              <Dumbbell size={40} />
            </div>
            <h3 className="text-2xl font-bold text-gym-dark mb-3">Elite Trainers</h3>
            <p className="text-gym-gray text-base">Train with the best. Our certified expert coaches provide personalized attention to ensure perfect form and maximum physical gains.</p>
          </div>
          
          <div className="p-8 bg-gym-light border border-gray-100 rounded-lg hover:shadow-2xl transition-all transform hover:-translate-y-1 text-center">
            <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-md text-gym-accent">
              <ShieldCheck size={40} />
            </div>
            <h3 className="text-2xl font-bold text-gym-dark mb-3">Guaranteed Success</h3>
            <p className="text-gym-gray text-base">We don't just sell memberships. We deliver a comprehensive transformation program that works. If you put in the work, you will succeed.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
