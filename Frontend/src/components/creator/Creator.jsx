import React from 'react'
import Navbar from '../components_lite/Navbar'
import Footer from '../components_lite/Footer'
import { Users, Target, Globe, Award } from 'lucide-react'

const Creator = () => {
  return (
    <div>
      <Navbar />
      
      {/* About Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-4xl font-bold mb-4">About GetHired</h1>
          <p className="text-xl opacity-90">Connecting talented professionals with their dream jobs</p>
        </div>
      </div>

      {/* Mission & Vision */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Mission */}
          <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition">
            <div className="flex items-center mb-4">
              <Target className="text-blue-600 mr-3" size={32} />
              <h2 className="text-2xl font-bold text-gray-800">Our Mission</h2>
            </div>
            <p className="text-gray-600 leading-relaxed">
              Our mission is to bridge the gap between employers and job seekers by providing a user-friendly platform where opportunities meet talent. We strive to empower individuals to find roles that match their skills and aspirations while helping companies discover the best candidates.
            </p>
          </div>

          {/* Vision */}
          <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition">
            <div className="flex items-center mb-4">
              <Globe className="text-purple-600 mr-3" size={32} />
              <h2 className="text-2xl font-bold text-gray-800">Our Vision</h2>
            </div>
            <p className="text-gray-600 leading-relaxed">
              To become a leading employment platform that transforms the job market landscape by making job searching and recruiting seamless, transparent, and accessible to everyone. We envision a world where every individual finds meaningful work and every organization finds the right talent.
            </p>
          </div>
        </div>
      </div>

      {/* Key Features */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Why Choose Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <Users className="text-blue-600 mx-auto mb-4" size={40} />
              <h3 className="text-xl font-bold text-gray-800 mb-2">Large Talent Pool</h3>
              <p className="text-gray-600">
                Access thousands of qualified professionals across various industries and skill levels ready to contribute to your organization.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <Award className="text-green-600 mx-auto mb-4" size={40} />
              <h3 className="text-xl font-bold text-gray-800 mb-2">Quality Opportunities</h3>
              <p className="text-gray-600">
                Job seekers find curated, verified positions from reputable companies with clear career growth paths and competitive benefits.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <Globe className="text-purple-600 mx-auto mb-4" size={40} />
              <h3 className="text-xl font-bold text-gray-800 mb-2">User-Friendly Platform</h3>
              <p className="text-gray-600">
                Our intuitive interface makes it easy to search for jobs, apply with one click, and manage applications efficiently.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* How It Works */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">How It Works</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* For Job Seekers */}
          <div className="bg-blue-50 p-6 rounded-lg border-l-4 border-blue-600">
            <h3 className="text-xl font-bold text-blue-600 mb-4">For Job Seekers</h3>
            <ol className="text-gray-700 space-y-3">
              <li className="flex">
                <span className="font-bold text-blue-600 mr-3">1.</span>
                <span>Create your profile with resume and skills</span>
              </li>
              <li className="flex">
                <span className="font-bold text-blue-600 mr-3">2.</span>
                <span>Browse jobs by category or search</span>
              </li>
              <li className="flex">
                <span className="font-bold text-blue-600 mr-3">3.</span>
                <span>Apply to positions that match your interests</span>
              </li>
              <li className="flex">
                <span className="font-bold text-blue-600 mr-3">4.</span>
                <span>Track applications and communicate with employers</span>
              </li>
            </ol>
          </div>

          {/* For Employers */}
          <div className="bg-green-50 p-6 rounded-lg border-l-4 border-green-600">
            <h3 className="text-xl font-bold text-green-600 mb-4">For Employers</h3>
            <ol className="text-gray-700 space-y-3">
              <li className="flex">
                <span className="font-bold text-green-600 mr-3">1.</span>
                <span>Register your company profile</span>
              </li>
              <li className="flex">
                <span className="font-bold text-green-600 mr-3">2.</span>
                <span>Post job openings with detailed descriptions</span>
              </li>
              <li className="flex">
                <span className="font-bold text-green-600 mr-3">3.</span>
                <span>Review applications from qualified candidates</span>
              </li>
              <li className="flex">
                <span className="font-bold text-green-600 mr-3">4.</span>
                <span>Hire the perfect fit for your organization</span>
              </li>
            </ol>
          </div>

          {/* Platform Highlights */}
          <div className="bg-purple-50 p-6 rounded-lg border-l-4 border-purple-600">
            <h3 className="text-xl font-bold text-purple-600 mb-4">Platform Highlights</h3>
            <ul className="text-gray-700 space-y-3">
              <li className="flex items-start">
                <span className="text-purple-600 mr-3">✓</span>
                <span>Advanced job filtering and search</span>
              </li>
              <li className="flex items-start">
                <span className="text-purple-600 mr-3">✓</span>
                <span>Secure application tracking</span>
              </li>
              <li className="flex items-start">
                <span className="text-purple-600 mr-3">✓</span>
                <span>Professional networking features</span>
              </li>
              <li className="flex items-start">
                <span className="text-purple-600 mr-3">✓</span>
                <span>Verified company profiles</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-4">Get in Touch</h2>
          <p className="text-lg mb-6 opacity-90">
            Have questions? We'd love to hear from you. Contact our support team anytime.
          </p>
          <div className="space-y-2">
            <p className="text-lg">Email: support@jobportal.com</p>
            <p className="text-lg">Phone: +1-800-JOB-HUNT</p>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}

export default Creator
