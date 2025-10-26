"use client"

import React from 'react'
import { motion } from 'framer-motion'
import { CheckCircle, Mail, Clock, CreditCard } from 'lucide-react'
import Link from 'next/link'

export default function ThankYouPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-2xl w-full"
      >
        <div className="bg-white rounded-lg shadow-lg p-8 text-center">
          {/* Success Icon */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <CheckCircle className="w-10 h-10 text-white" />
          </motion.div>

          {/* Main Message */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              Wow, you're almost famous! 🎉
            </h1>
            <p className="text-xl text-gray-600 mb-6">
              We're just putting the finishing touches on your store and it will be ready soon!
            </p>
          </motion.div>

          {/* Processing Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6"
          >
            <div className="flex items-center justify-center mb-4">
              <Clock className="w-6 h-6 text-blue-600 mr-2" />
              <h2 className="text-lg font-semibold text-blue-900">What happens next?</h2>
            </div>
            <div className="text-left space-y-3">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                <p className="text-blue-800">
                  <strong>Processing time:</strong> We're on average processing signups within 4 working hours
                </p>
              </div>
              <div className="flex items-start space-x-3">
                <Mail className="w-4 h-4 text-blue-600 mt-1" />
                <p className="text-blue-800">
                  <strong>Email confirmation:</strong> Check your inbox for a confirmation email with next steps
                </p>
              </div>
              <div className="flex items-start space-x-3">
                <CreditCard className="w-4 h-4 text-blue-600 mt-1" />
                <p className="text-blue-800">
                  <strong>Stripe verification:</strong> Look out for an email or text from Stripe to verify your identity
                </p>
              </div>
            </div>
          </motion.div>

          {/* Next Steps */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="space-y-4"
          >
            <h3 className="text-lg font-semibold text-gray-900">While you wait...</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-medium text-gray-900 mb-2">Prepare your products</h4>
                <p className="text-sm text-gray-600">Start gathering photos and descriptions for your first listings</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-medium text-gray-900 mb-2">Join our community</h4>
                <p className="text-sm text-gray-600">Connect with other traders and get support</p>
              </div>
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.0 }}
            className="mt-8 pt-6 border-t border-gray-200"
          >
            <p className="text-sm text-gray-600 mb-4">
              Questions? We're here to help!
            </p>
            <div className="flex justify-center space-x-4">
              <Link
                href="/contact"
                className="text-primary hover:text-primary/80 font-medium"
              >
                Contact Support
              </Link>
              <Link
                href="/"
                className="text-gray-600 hover:text-gray-800 font-medium"
              >
                Back to Home
              </Link>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  )
}




