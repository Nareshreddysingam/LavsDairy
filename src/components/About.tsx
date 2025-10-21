import React from 'react';
import { Award, Users, Truck, Heart } from 'lucide-react';

export const About: React.FC = () => {
  const features = [
    {
      icon: Heart,
      title: 'Farm to Door',
      description: 'Direct sourcing from local cow farmers ensures the freshest, purest milk with no intermediaries.',
      color: 'text-red-500'
    },
    {
      icon: Award,
      title: 'Premium Quality',
      description: 'Our badham milk and specialty shakes are crafted with the finest ingredients and traditional recipes.',
      color: 'text-amber-500'
    },
    {
      icon: Truck,
      title: 'Express Delivery',
      description: '8-15 minute delivery service ensures you receive fresh products at the perfect temperature.',
      color: 'text-blue-500'
    },
    {
      icon: Users,
      title: 'Customer First',
      description: 'We listen to what our customers need and continuously improve our products and services.',
      color: 'text-green-500'
    }
  ];

  return (
  <section id="about" className="py-16 section-bg">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 card-bg p-8 md:p-12 rounded-3xl shadow-2xl">
            <div className="space-y-4">
              <h2 className="text-4xl font-bold text-gray-900">
                About <span className="text-amber-600">Lavs Dairy</span>
              </h2>
              <p className="text-xl text-gray-600 leading-relaxed">
                Founded by <strong>Naresh Singam</strong>, Lavs Dairy represents our commitment to 
                delivering the purest, freshest dairy products directly from village farms to your doorstep.
              </p>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Our Mission</h3>
                <p className="text-gray-600 leading-relaxed">
                  To provide our customers with 100% pure, unprocessed dairy products that retain 
                  all their natural goodness. We believe in transparency, quality, and the traditional 
                  methods that make dairy products truly nutritious.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">What Makes Us Special</h3>
                <ul className="text-gray-600 space-y-2">
                  <li className="flex items-start">
                    <span className="text-amber-500 mr-2">•</span>
                    No water added - 100% pure milk from healthy cows
                  </li>
                  <li className="flex items-start">
                    <span className="text-amber-500 mr-2">•</span>
                    Traditional badham milk recipes with premium almonds
                  </li>
                  <li className="flex items-start">
                    <span className="text-amber-500 mr-2">•</span>
                    Specialty shakes with kumkum flower and jeedi pappu
                  </li>
                  <li className="flex items-start">
                    <span className="text-amber-500 mr-2">•</span>
                    Ultra-fast delivery maintaining cold chain integrity
                  </li>
                </ul>
              </div>
            </div>

            <div className="card-bg rounded-xl p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Contact Information</h3>
              <div className="space-y-1 text-gray-600">
                <p>📧 lavsdairy@gmail.com</p>
                <p>📱 9515855625</p>
                <p>🌐 Lavs Dairy.in</p>
                <p>🏢 Lavs Dairy Pvt Ltd</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {features.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <div
                  key={index}
                  className="card-bg rounded-xl p-6 shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300 border border-amber-100/30 dark:border-slate-800/60"
                >
                  <div className={`w-12 h-12 rounded-lg bg-gray-100 flex items-center justify-center mb-4`}>
                    <IconComponent className={`w-6 h-6 ${feature.color}`} />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};