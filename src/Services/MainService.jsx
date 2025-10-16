import React from "react";
import services from "./ServicesData";
import ServiceCard from '../Services/ServicesCard'

const MainService = () => {
  return (
    <section className="py-12 bg-gray-50" id="services">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Our Services</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Explore our range of professional delivery and logistics solutions designed to help your business thrive.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <ServiceCard
              key={index}
              icon={service.icon}
              title={service.title}
              description={service.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default MainService 
