import React from "react";
import AboutImage from "../assets/multiplePizzas.jpeg";
import TimelineEvent from "../components/TimelineEvent";

function About() {
  const timelineEvents = [
    {
      year: "1985",
      title: "The Beginning",
      description:
        "Pedro opened his first small pizzeria with just four tables and a dream.",
    },
    {
      year: "1995",
      title: "Expansion",
      description:
        "After gaining popularity, we moved to a larger location and expanded our menu.",
    },
    {
      year: "2005",
      title: "Award Winning",
      description:
        'Recognized as the "Best Pizza in Town" by the Local Food Critics Association.',
    },
    {
      year: "2023",
      title: "Today",
      description:
        "With multiple locations and a passionate team, we continue to serve the best pizza around.",
    },
  ];

  const testimonials = [
    {
      quote:
        "The best pizza I've ever had! The crust is perfect and the toppings are always fresh.",
      author: "Michael Johnson",
      location: "Local Food Blogger",
    },
    {
      quote:
        "Pedro's has been our family's go-to pizzeria for years. Their consistency and quality is unmatched.",
      author: "Sarah Williams",
      location: "Loyal Customer",
    },
    {
      quote:
        "The authentic Italian flavors take me back to my childhood in Naples. Simply delicious!",
      author: "Antonio Rossi",
      location: "Italian Chef",
    },
  ];

  return (
    <div className="bg-gray-50">
      {/* Hero Section */}
      <div className="relative">
        <div className="h-96 overflow-hidden">
          <img
            src={AboutImage}
            alt="Pizza making"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black opacity-60"></div>
        </div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white px-4">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Story</h1>
            <p className="text-xl max-w-3xl">
              From humble beginnings to becoming the community's favorite pizzeria
            </p>
          </div>
        </div>
      </div>

      {/* Our History */}
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Our History</h2>
          <p className="text-gray-600">
            Pedro's Pizzeria was founded with a simple mission: to bring
            authentic Italian pizza to our community using the freshest
            ingredients and traditional techniques. What started as a small
            family business has grown into a beloved local institution.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative max-w-3xl mx-auto">
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-red-200"></div>
          {timelineEvents.map((event, index) => (
            <TimelineEvent
              key={index}
              year={event.year}
              title={event.title}
              description={event.description}
              isLeft={index % 2 === 0}
            />
          ))}
        </div>
      </div>

      {/* Our Values */}
      <div className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Our Values</h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              These core principles guide everything we do at Pedro's Pizzeria
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gray-50 p-6 rounded-lg text-center">
              <div className="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center text-2xl mx-auto mb-4">
                🍅
              </div>
              <h3 className="text-xl font-semibold mb-2">Quality Ingredients</h3>
              <p className="text-gray-600">
                We source only the freshest, highest-quality ingredients for our
                pizzas. No compromises.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg text-center">
              <div className="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center text-2xl mx-auto mb-4">
                👨‍👩‍👧‍👦
              </div>
              <h3 className="text-xl font-semibold mb-2">Family First</h3>
              <p className="text-gray-600">
                We treat our customers like family, creating a warm and welcoming
                atmosphere for everyone.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg text-center">
              <div className="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center text-2xl mx-auto mb-4">
                🤝
              </div>
              <h3 className="text-xl font-semibold mb-2">Community Support</h3>
              <p className="text-gray-600">
                We're proud to be part of this community and actively support
                local initiatives and charities.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Testimonials */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            What Our Customers Say
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-md">
              <div className="text-4xl text-red-200 mb-4">"</div>
              <p className="text-gray-600 mb-4 italic">
                {testimonial.quote}
              </p>
              <div className="font-semibold">{testimonial.author}</div>
              <div className="text-gray-500 text-sm">
                {testimonial.location}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default About;
