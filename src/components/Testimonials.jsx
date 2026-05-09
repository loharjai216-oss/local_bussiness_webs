import { Star } from 'lucide-react';

export default function Testimonials() {
  return (
    <section className="py-24 bg-gym-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-black text-gym-dark mb-4">What Our Champions Say</h2>
          <div className="h-1 w-20 bg-gym-accent mx-auto mb-6"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-lg shadow-lg relative">
            <div className="flex text-gym-accent mb-4">
              <Star fill="currentColor" size={20} />
              <Star fill="currentColor" size={20} />
              <Star fill="currentColor" size={20} />
              <Star fill="currentColor" size={20} />
              <Star fill="currentColor" size={20} />
            </div>
            <p className="text-gym-gray mb-6 italic">"I spent years paying for gym memberships and seeing zero changes. Within 3 months here, thanks to their diet and fitness planner, I lost 15kg and feel stronger than ever. The trainers here genuinely care!"</p>
            <div className="font-bold text-gym-dark">— Rahul M.</div>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-lg relative">
            <div className="flex text-gym-accent mb-4">
              <Star fill="currentColor" size={20} />
              <Star fill="currentColor" size={20} />
              <Star fill="currentColor" size={20} />
              <Star fill="currentColor" size={20} />
              <Star fill="currentColor" size={20} />
            </div>
            <p className="text-gym-gray mb-6 italic">"I came in wanting to compete in my first physique show. The level of detail in their daily routine management and coaching is elite. They prepped me perfectly, and I placed top 3. Simply the best gym in the city."</p>
            <div className="font-bold text-gym-dark">— Samir K.</div>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-lg relative">
            <div className="flex text-gym-accent mb-4">
              <Star fill="currentColor" size={20} />
              <Star fill="currentColor" size={20} />
              <Star fill="currentColor" size={20} />
              <Star fill="currentColor" size={20} />
              <Star fill="currentColor" size={20} />
            </div>
            <p className="text-gym-gray mb-6 italic">"Simple, effective, and encouraging. The trainers push you to your limits but never make you feel intimidated. Taking their personalized coaching was the best investment I’ve made in my health."</p>
            <div className="font-bold text-gym-dark">— Priya S.</div>
          </div>
        </div>
      </div>
    </section>
  );
}
