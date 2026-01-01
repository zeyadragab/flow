import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiCalendar, FiShield, FiUsers, FiShoppingCart, FiTrendingUp, FiMapPin } from 'react-icons/fi';

const Home = () => {
  const features = [
    {
      icon: <FiCalendar className="text-4xl text-primary-600" />,
      title: 'Easy Event Booking',
      description: 'Browse and book tickets for concerts, sports, conferences, and more with just a few clicks.'
    },
    {
      icon: <FiShield className="text-4xl text-primary-600" />,
      title: 'Face ID Security',
      description: 'AI-powered Face ID detection for quick, secure, and contactless event entry.'
    },
    {
      icon: <FiUsers className="text-4xl text-primary-600" />,
      title: 'Smart Crowd Management',
      description: 'AI-optimized entrance division system to manage crowd flow efficiently.'
    },
    {
      icon: <FiShoppingCart className="text-4xl text-primary-600" />,
      title: 'White Market',
      description: 'Safely resell or purchase tickets through our verified white market platform.'
    },
    {
      icon: <FiTrendingUp className="text-4xl text-primary-600" />,
      title: 'In-Venue Food Ordering',
      description: 'Order food and drinks directly from your seat for pickup or delivery.'
    },
    {
      icon: <FiMapPin className="text-4xl text-primary-600" />,
      title: 'Interactive Venue Maps',
      description: 'Navigate large venues easily with our interactive digital maps.'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="gradient-bg text-white py-20">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Experience Events Like Never Before
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-100">
              The most advanced event planning platform with AI-powered features
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/events" className="bg-white text-primary-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors">
                Browse Events
              </Link>
              <Link to="/register" className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-primary-600 transition-colors">
                Get Started
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="section-title">Why Choose FlowTech?</h2>
            <p className="text-xl text-gray-600">
              Cutting-edge technology meets seamless user experience
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card p-6 text-center"
              >
                <div className="flex justify-center mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-100">
        <div className="container-custom text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-xl text-gray-600 mb-8">
            Join thousands of event-goers and creators on FlowTech
          </p>
          <Link to="/register" className="btn-primary text-lg px-10 py-4">
            Create Your Account
          </Link>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 gradient-bg text-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <h3 className="text-5xl font-bold mb-2">10K+</h3>
              <p className="text-xl">Events Hosted</p>
            </div>
            <div>
              <h3 className="text-5xl font-bold mb-2">500K+</h3>
              <p className="text-xl">Tickets Sold</p>
            </div>
            <div>
              <h3 className="text-5xl font-bold mb-2">50K+</h3>
              <p className="text-xl">Happy Users</p>
            </div>
            <div>
              <h3 className="text-5xl font-bold mb-2">98%</h3>
              <p className="text-xl">Satisfaction Rate</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
