export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">About MedCare</h1>
          <p className="text-xl text-gray-600">Your trusted partner in healthcare</p>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Our Mission</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            At MedCare, we believe that quality healthcare should be accessible to everyone. 
            Our platform connects patients with experienced healthcare professionals, making 
            it easier than ever to schedule appointments and receive the care you need.
          </p>
          <p className="text-gray-700 leading-relaxed">
            We are committed to providing a seamless, user-friendly experience that puts 
            your health and convenience first. Our team of dedicated professionals works 
            tirelessly to ensure that every interaction with our platform is smooth, 
            secure, and beneficial to your well-being.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="flex items-center mb-4">
              <div className="bg-blue-100 p-3 rounded-full">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 ml-4">Quality Care</h3>
            </div>
            <p className="text-gray-700">
              We partner with highly qualified and experienced healthcare professionals 
              who are committed to providing the best possible care for our patients.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="flex items-center mb-4">
              <div className="bg-green-100 p-3 rounded-full">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 ml-4">Secure & Private</h3>
            </div>
            <p className="text-gray-700">
              Your health information is protected with the highest level of security. 
              We use industry-standard encryption to ensure your data remains private and secure.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="flex items-center mb-4">
              <div className="bg-purple-100 p-3 rounded-full">
                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 ml-4">Easy Booking</h3>
            </div>
            <p className="text-gray-700">
              Book appointments with just a few clicks. Our intuitive platform makes 
              it simple to find available time slots and schedule your visit.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="flex items-center mb-4">
              <div className="bg-orange-100 p-3 rounded-full">
                <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 ml-4">24/7 Support</h3>
            </div>
            <p className="text-gray-700">
              Our customer support team is available around the clock to help you 
              with any questions or concerns you may have.
            </p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Our Story</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            MedCare was founded with a simple vision: to make healthcare more accessible 
            and convenient for everyone. We recognized that the traditional healthcare 
            system often created barriers for patients seeking care, from long wait times 
            to complicated booking processes.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Today, we're proud to serve thousands of patients and healthcare providers, 
            helping to bridge the gap between patients and quality care. Our platform 
            continues to evolve based on feedback from our community, ensuring we always 
            meet the changing needs of modern healthcare.
          </p>
        </div>
      </div>
    </div>
  );
} 