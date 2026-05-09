import { Activity, Apple, Clock } from 'lucide-react';

export default function Services() {
  return (
    <section id="services" className="py-24 bg-gym-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-black text-gym-dark mb-4">A Complete Blueprint For Your Fitness</h2>
          <div className="h-1 w-20 bg-gym-accent mx-auto mb-6"></div>
          <p className="text-lg text-gym-gray font-medium">
            We don't just tell you what to lift. We architect your entire fitness lifestyle.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Service 1 */}
          <div className="bg-white p-10 rounded-lg shadow-sm border-t-4 border-gym-accent hover:shadow-2xl transition-all group">
            <Activity size={48} className="text-gym-accent mb-6 transform group-hover:scale-110 transition-transform" />
            <h3 className="text-2xl font-bold text-gym-dark mb-4">Custom Fitness Planner</h3>
            <p className="text-gym-gray leading-relaxed text-base">
              Stop guessing your workouts. Our elite trainers build a structured, step-by-step training program tailored specifically to your body type, fitness level, and goals.
            </p>
          </div>

          {/* Service 2 */}
          <div className="bg-white p-10 rounded-lg shadow-sm border-t-4 border-gym-accent hover:shadow-2xl transition-all group">
            <Apple size={48} className="text-gym-accent mb-6 transform group-hover:scale-110 transition-transform" />
            <h3 className="text-2xl font-bold text-gym-dark mb-4">Personalized Diet Planner</h3>
            <p className="text-gym-gray leading-relaxed text-base">
              You can't out-train a bad diet. We provide easy-to-follow, highly effective nutrition plans that fuel your workouts and accelerate your fat loss or muscle gains without starving.
            </p>
          </div>

          {/* Service 3 */}
          <div className="bg-white p-10 rounded-lg shadow-sm border-t-4 border-gym-accent hover:shadow-2xl transition-all group">
            <Clock size={48} className="text-gym-accent mb-6 transform group-hover:scale-110 transition-transform" />
            <h3 className="text-2xl font-bold text-gym-dark mb-4">Daily Routine Management</h3>
            <p className="text-gym-gray leading-relaxed text-base">
              Success happens outside the gym, too. We help you build winning daily habits, tracking your sleep, hydration, and recovery to ensure you stay on track 24/7.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
