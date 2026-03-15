
import React from "react";
import {
  FaLaptopCode,
  FaPalette,
  FaChartLine,
  FaShoppingCart,
  FaDatabase,
  FaShieldAlt,
} from "react-icons/fa";

const Services = () => {
  const services = [
    {
      icon: <FaLaptopCode />,
      title: "Development",
      items: [
        "Website Development",
        "Mobile App Development",
        "Game Development",
        "Custom Software",
      ],
    },
    {
      icon: <FaPalette />,
      title: "Design & Creative",
      items: [
        "UI/UX Design",
        "Multimedia Animation",
        "Brand Identity",
        "Graphic Design",
      ],
    },
    {
      icon: <FaChartLine />,
      title: "Digital Marketing",
      items: [
        "SEO Optimization",
        "Social Media Marketing",
        "Content Marketing",
        "PPC Advertising",
      ],
    },
    {
      icon: <FaShoppingCart />,
      title: "E-commerce Solutions",
      items: [
        "Online Store Development",
        "Payment Integration",
        "Inventory Management",
        "Shopping Cart Solutions",
      ],
    },
    {
      icon: <FaDatabase />,
      title: "Database Management",
      items: [
        "Database Design",
        "Data Migration",
        "Performance Optimization",
        "Backup Solutions",
      ],
    },
    {
      icon: <FaShieldAlt />,
      title: "Cybersecurity",
      items: [
        "Security Audits",
        "Threat Protection",
        "Data Encryption",
        "Compliance Management",
      ],
    },
  ];

  return (
    <section className="py-20 px-6 md:px-10 bg-[#f7f7f7]">

      {/* Title */}
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold mb-3">
          Our Services
        </h2>
        <p className="text-gray-600">
          Comprehensive technology solutions tailored to your business needs
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

        {services.map((service, index) => (
          <div
            key={index}
            className="bg-white p-8 rounded-lg border border-gray-200 
            transition duration-300 hover:-translate-y-2 
            hover:shadow-xl hover:border-[#c79b2c]"
          >

            {/* Icon */}
            <div className="w-12 h-12 bg-[#c79b2c] text-white flex items-center justify-center rounded-md text-xl mb-5">
              {service.icon}
            </div>

            {/* Title */}
            <h3 className="text-xl font-semibold mb-4">
              {service.title}
            </h3>

            {/* List */}
            <ul className="space-y-2 text-gray-600 mb-5">
              {service.items.map((item, i) => (
                <li key={i}>• {item}</li>
              ))}
            </ul>

            <a
              href="#"
              className="text-[#c79b2c] font-semibold hover:underline"
            >
              Learn More →
            </a>

          </div>
        ))}

      </div>

    </section>
  );
};

export default Services;
