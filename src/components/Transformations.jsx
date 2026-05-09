export default function Transformations() {
  return (
    <section id="transformations" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-black text-gym-dark mb-4">Real Results. Real Lives.</h2>
          <div className="h-1 w-20 bg-gym-accent mx-auto mb-6"></div>
          <p className="text-lg text-gym-gray font-medium">
            See the jaw-dropping blast results our clients have achieved with our coaching.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="overflow-hidden rounded-lg shadow-2xl relative group">
            <img 
              src="https://hips.hearstapps.com/hmg-prod/images/mh-1-11-transformation-1641911017.jpg?crop=1xw:1xh;center,top&resize=1200:*" 
              alt="Fitness Transformation" 
              className="w-full h-[500px] object-cover transform group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-6">
              <p className="text-white font-bold text-xl">12-Week Transformation</p>
              <p className="text-gray-300">Fat loss & Muscle definition</p>
            </div>
          </div>
          
          <div className="overflow-hidden rounded-lg shadow-2xl relative group">
            <img 
              src="https://www.afspremier.com/wp-content/uploads/2018/12/grant-front-Transformation-AFS-Premier-FItness-750x750.jpg" 
              alt="Weight Loss Transformation" 
              className="w-full h-[500px] object-cover transform group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-6">
              <p className="text-white font-bold text-xl">Competition Prep</p>
              <p className="text-gray-300">Shredded condition & Stage ready</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
