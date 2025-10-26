"use client"

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Check } from 'lucide-react'

// Import the step components (we'll create these next)
import Step1Basics from '@/components/trader-signup/Step1Basics'
import Step2Shop from '@/components/trader-signup/Step2Shop'
import Step3KYC from '@/components/trader-signup/Step3KYC'
import Step4Final from '@/components/trader-signup/Step4Final'
import SaveModal from '@/components/trader-signup/SaveModal'
import ErrorModal from '@/components/trader-signup/ErrorModal'
import { TraderSignupService } from '@/lib/trader-signup-service'
import { useRouter } from 'next/navigation'

// Types for our form data
export interface TraderSignupData {
  // Step 1
  firstName: string
  lastName: string
  email: string
  password: string
  confirmPassword: string
  postcode?: string
  address: string
  fetchedAddress: string
  dateOfBirth: string
  phone: string
  
  // Step 2
  shopName: string
  shopHandle: string
  shopDescription: string
  productCategory: string
  averageDispatchTime: string
  alreadySellOnline: boolean
  existingWebsiteUrl: string
  creativeStyle: string
  instagramHandle: string
  twitterHandle: string
  
  // Step 3
  homeAddress: string
  stripeDataSharing: boolean
  businessType: string
  estimatedMonthlySales: string
  websiteUrl: string
  proofOfId: File | null
  proofOfAddress: File | null
  
  // Step 4
  bankSortCode: string
  bankAccountNumber: string
  termsAccepted: boolean
  privacyAccepted: boolean
  marketingOptIn: boolean
  ageConfirmed: boolean
}

const steps = [
  { id: 1, title: "Let's get you selling", component: Step1Basics },
  { id: 2, title: "Tell us about your shop", component: Step2Shop },
  { id: 3, title: "Show us your stuff", component: Step3KYC },
  { id: 4, title: "Almost famous", component: Step4Final }
]

export default function TraderSignupPage() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState<Partial<TraderSignupData>>({})
  const [showSaveModal, setShowSaveModal] = useState(false)
  const [saveModalMessage, setSaveModalMessage] = useState('')
  const [showErrorModal, setShowErrorModal] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [missingFields, setMissingFields] = useState<string[]>([])
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Fun save modal messages that rotate
  const saveMessages = [
    "This looks fantastic – nice save!",
    "Looking sharp – we've locked that in.",
    "Nailed it – onward we go!",
    "So good we hit save twice – done!",
    "Mic-drop moment – saved!"
  ]

  const handleSave = () => {
    // Auto-save functionality
    const randomMessage = saveMessages[Math.floor(Math.random() * saveMessages.length)]
    setSaveModalMessage(randomMessage)
    setShowSaveModal(true)
    
    // Hide modal after 2 seconds
    setTimeout(() => setShowSaveModal(false), 2000)
  }

  const validateStep = (step: number): { isValid: boolean; missingFields: string[] } => {
    const missing: string[] = []
    
    switch (step) {
      case 1:
        if (!formData.firstName) missing.push('First name')
        if (!formData.lastName) missing.push('Last name')
        if (!formData.email) missing.push('Email address')
        if (!formData.password) missing.push('Password')
        if (!formData.confirmPassword) missing.push('Confirm password')
        if (formData.password !== formData.confirmPassword) missing.push('Passwords must match')
        if (!formData.address) missing.push('Address')
        if (!formData.dateOfBirth) missing.push('Date of birth')
        if (!formData.phone) missing.push('Phone number')
        break
      case 2:
        if (!formData.shopName) missing.push('Shop name')
        if (!formData.shopHandle) missing.push('Shop handle')
        if (!formData.shopDescription) missing.push('Shop description')
        if (!formData.productCategory) missing.push('Product category')
        if (!formData.averageDispatchTime) missing.push('Average dispatch time')
        break
      case 3:
        if (!formData.homeAddress) missing.push('Home address')
        if (!formData.businessType) missing.push('Business type')
        if (!formData.estimatedMonthlySales) missing.push('Estimated monthly sales')
        if (!formData.stripeDataSharing) missing.push('Stripe data sharing agreement')
        break
      case 4:
        if (!formData.bankSortCode) missing.push('Bank sort code')
        if (!formData.bankAccountNumber) missing.push('Bank account number')
        if (!formData.termsAccepted) missing.push('Terms of Service')
        if (!formData.privacyAccepted) missing.push('Privacy Policy')
        if (!formData.ageConfirmed) missing.push('Age confirmation')
        break
    }
    
    return { isValid: missing.length === 0, missingFields: missing }
  }

  const handleNext = () => {
    const validation = validateStep(currentStep)
    
    if (!validation.isValid) {
      setErrorMessage("Please complete all required fields before continuing.")
      setMissingFields(validation.missingFields)
      setShowErrorModal(true)
      return
    }
    
    // Show save modal when moving to next step
    const randomMessage = saveMessages[Math.floor(Math.random() * saveMessages.length)]
    setSaveModalMessage(randomMessage)
    setShowSaveModal(true)
    
    // Hide modal after 2 seconds and then move to next step
    setTimeout(() => {
      setShowSaveModal(false)
      if (currentStep < steps.length) {
        setCurrentStep(currentStep + 1)
      }
    }, 2000)
  }

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSubmit = async () => {
    setIsSubmitting(true)
    
    try {
      // Validate final step
      const validation = validateStep(4)
      if (!validation.isValid) {
        setErrorMessage("Please complete all required fields before creating your shop.")
        setMissingFields(validation.missingFields)
        setShowErrorModal(true)
        setIsSubmitting(false)
        return
      }

      // Create trader account
      const result = await TraderSignupService.createTraderAccount(formData as TraderSignupData)
      
      if (result.success) {
        // Redirect to thank you page
        router.push('/trader-signup/thank-you')
      } else {
        setErrorMessage(result.message)
        setMissingFields([])
        setShowErrorModal(true)
      }
    } catch (error: any) {
      setErrorMessage('Something went wrong. Please try again.')
      setMissingFields([])
      setShowErrorModal(true)
    } finally {
      setIsSubmitting(false)
    }
  }

  const CurrentStepComponent = steps[currentStep - 1].component

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Join Pasture</h1>
              <p className="text-gray-600">Start selling your amazing products</p>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-500">Step {currentStep} of 4</span>
            </div>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="bg-white border-b">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  currentStep > step.id 
                    ? 'bg-green-500 text-white' 
                    : currentStep === step.id 
                    ? 'bg-primary text-white' 
                    : 'bg-gray-200 text-gray-500'
                }`}>
                  {currentStep > step.id ? (
                    <Check className="w-4 h-4" />
                  ) : (
                    <span className="text-sm font-medium">{step.id}</span>
                  )}
                </div>
                <span className={`ml-2 text-sm font-medium ${
                  currentStep >= step.id ? 'text-gray-900' : 'text-gray-500'
                }`}>
                  {step.title}
                </span>
                {index < steps.length - 1 && (
                  <div className={`w-16 h-0.5 mx-4 ${
                    currentStep > step.id ? 'bg-green-500' : 'bg-gray-200'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <CurrentStepComponent
              formData={formData}
              setFormData={setFormData}
              onSave={handleSave}
            />
          </motion.div>
        </AnimatePresence>

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-8">
          <button
            onClick={handlePrevious}
            disabled={currentStep === 1}
            className={`flex items-center px-4 py-2 rounded-md ${
              currentStep === 1
                ? 'text-gray-400 cursor-not-allowed'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            <ChevronLeft className="w-4 h-4 mr-2" />
            Previous
          </button>

          {currentStep < steps.length ? (
            <button
              onClick={handleNext}
              className="flex items-center px-6 py-2 bg-primary text-white rounded-md hover:bg-primary/90"
            >
              Next
              <ChevronRight className="w-4 h-4 ml-2" />
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="flex items-center px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Creating your shop...' : 'Create my shop'}
            </button>
          )}
        </div>
      </div>

      {/* Save Modal */}
      <SaveModal
        isOpen={showSaveModal}
        message={saveModalMessage}
        onClose={() => setShowSaveModal(false)}
      />

      {/* Error Modal */}
      <ErrorModal
        isOpen={showErrorModal}
        message={errorMessage}
        missingFields={missingFields}
        onClose={() => setShowErrorModal(false)}
      />
    </div>
  )
}
