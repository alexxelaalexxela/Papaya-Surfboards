import React from 'react';
import { Waves, Heart, Users, Award } from 'lucide-react';

const About = () => {
  const features = [
    {
      icon: Waves,
      title: 'Handcrafted Quality',
      description: 'Every surfboard is prepared with care to match local wave conditions and each surfer\'s style.'
    },
    {
      icon: Heart,
      title: 'Passion for Surf',
      description: 'Papaya Surfboards is built around a love for the ocean and a commitment to helping surfers progress with confidence.'
    },
    {
      icon: Users,
      title: 'Community First',
      description: 'From first-timers to experienced riders, we support the local surf community with friendly service and trusted advice.'
    },
    {
      icon: Award,
      title: 'All-in-One Surf Shop',
      description: 'Custom boards, board rentals, surf lessons, and ding repairs - everything in one place at Papaya Surfboards Playa.'
    }
  ];

  return (
    <section className="py-20 bg-sand-light">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6">
              Our Story
            </h2>
            <div className="w-24 h-1 bg-ocean-medium mx-auto mb-6"></div>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Papaya Surfboards brings together shaping, rentals, and surf coaching so you can ride the best waves of El Salvador with the right setup.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            {/* Story Content */}
            <div className="space-y-6">
              <h3 className="font-serif text-2xl font-semibold text-foreground">
                Built Around Real Surf Needs
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Located at Papaya Surfboards Playa, El Salvador, the shop helps surfers choose the right board for local conditions and personal goals.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Whether you need a custom shape, a rental for your trip, or a fast ding repair, our team keeps the process simple and practical.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                We focus on quality equipment, clear recommendations, and reliable service so you can spend more time in the water.
              </p>
            </div>

            {/* Image */}
            <div className="relative">
              <img 
                src="/images/papaya-surf-training.png" 
                alt="Papaya Surfboards surf training on the beach"
                className="rounded-lg wood-shadow w-full"
              />
              <div className="absolute inset-0 rounded-lg ring-1 ring-wood-medium opacity-20"></div>
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center group">
                <div className="w-16 h-16 mx-auto mb-4 bg-ocean-gradient rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="h-8 w-8 text-blue-500" />
                </div>
                <h4 className="font-serif text-xl font-semibold text-foreground mb-3">
                  {feature.title}
                </h4>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;