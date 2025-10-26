"use client"

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { getAllJobs, Job } from '@/lib/firebase/admin'

export default function CareersPage() {
  const [jobs, setJobs] = useState<Job[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadJobs()
  }, [])

  const loadJobs = async () => {
    try {
      const jobsData = await getAllJobs()
      
      // Sort: featured jobs first, then alphabetically
      const sortedJobs = jobsData.sort((a, b) => {
        if (a.featured && !b.featured) return -1
        if (!a.featured && b.featured) return 1
        return a.title.localeCompare(b.title)
      })
      
      setJobs(sortedJobs)
    } catch (err) {
      console.error('Error loading jobs:', err)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="flex items-center justify-center min-h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-gray-600">Loading jobs...</p>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main>
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-primary to-primary/80 py-16 text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-4">Work at Pasture</h1>
            <p className="text-2xl mb-2">Built in Gosforth, fuelled by Greggs, powered by people who give a damn.</p>
            <p className="text-xl">We're not hiring right now – but we're always listening.</p>
          </div>
        </div>

        {/* Content Section */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          {/* Future Roles */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              {jobs.length > 0 ? 'Open Positions' : 'Future Roles (when we grow)'}
            </h2>
            {jobs.length > 0 ? (
              <div className="grid gap-4">
                {jobs.map((job) => (
                  <div key={job.id} className="bg-white rounded-lg shadow-sm p-6 border-2 border-primary/20">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-xl font-bold text-gray-900">{job.title}</h3>
                          {job.featured && (
                            <span className="px-2 py-1 text-xs font-medium bg-primary/20 text-primary rounded-full">
                              Featured
                            </span>
                          )}
                        </div>
                        <p className="text-gray-700 mb-2">{job.description}</p>
                        <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                          <span>{job.department}</span>
                          <span>•</span>
                          <span>{job.location}</span>
                          <span>•</span>
                          <span className="capitalize">{job.type}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid gap-4">
                <div className="bg-white rounded-lg shadow-sm p-6 border-2 border-primary/20">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Full-Stack Engineer</h3>
                  <p className="text-gray-700">Next.js / TypeScript</p>
                </div>
                <div className="bg-white rounded-lg shadow-sm p-6 border-2 border-primary/20">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Customer Success</h3>
                  <p className="text-gray-700">Human-first support</p>
                </div>
                <div className="bg-white rounded-lg shadow-sm p-6 border-2 border-primary/20">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Maker Outreach</h3>
                  <p className="text-gray-700">Events & coffee chats</p>
                </div>
              </div>
            )}
          </section>

          {/* Perks */}
          <section className="mb-12 bg-gradient-to-br from-primary/20 to-primary/10 rounded-lg p-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Perks When We Do Hire</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="flex items-start space-x-3">
                <span className="text-2xl">📈</span>
                <p className="text-gray-700"><strong>Equity from day 1</strong> (even part-timers)</p>
              </div>
              <div className="flex items-start space-x-3">
                <span className="text-2xl">☕️</span>
                <p className="text-gray-700"><strong>Free Greggs coffee</strong> on shift days</p>
              </div>
              <div className="flex items-start space-x-3">
                <span className="text-2xl">🕐</span>
                <p className="text-gray-700"><strong>Flexible hours</strong> & Metro season ticket loan</p>
              </div>
              <div className="flex items-start space-x-3">
                <span className="text-2xl">🏆</span>
                <p className="text-gray-700"><strong>Charter Maker status</strong> (0% fees for life on your own shop)</p>
              </div>
              <div className="flex items-start space-x-3">
                <span className="text-2xl">💻</span>
                <p className="text-gray-700"><strong>Choose-your-gear budget</strong> (laptop, mouse, keyboard)</p>
              </div>
              <div className="flex items-start space-x-3">
                <span className="text-2xl">😊</span>
                <p className="text-gray-700"><strong>No scary panel interviews</strong> – just coffee & a paid mini-task</p>
              </div>
            </div>
          </section>

          {/* Keep in Touch */}
          <section className="mb-12 bg-gray-100 rounded-lg p-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Keep in Touch</h2>
            <p className="text-lg text-gray-700 mb-6">
              If you'd love to help UK makers keep more of what they earn, send us:
            </p>
            <ul className="space-y-3 text-lg text-gray-700 mb-6">
              <li className="flex items-start">
                <span className="text-primary mr-3">•</span>
                <span>Your CV</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary mr-3">•</span>
                <span>100–200 words on why you love helping makers (emoji welcome)</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary mr-3">•</span>
                <span>Email to: <a href="mailto:jobs@wearepasture.co.uk" className="text-primary font-semibold hover:underline">jobs@wearepasture.co.uk</a></span>
              </li>
            </ul>
            <p className="text-lg text-gray-700">
              When a role opens, we'll ping you first – and buy the Greggs coffee. ☕️🥐💚
            </p>
          </section>

          {/* CTA */}
          <div className="text-center py-8">
            <div className="bg-primary/10 rounded-lg p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Ready to help UK makers succeed?
              </h3>
              <p className="text-lg text-gray-700 mb-6">
                Send us your details and we'll be in touch when opportunities open up.
              </p>
              <a
                href="mailto:jobs@wearepasture.co.uk"
                className="inline-block bg-primary text-white px-8 py-4 rounded-full font-semibold hover:bg-primary/90 transition-colors text-lg"
              >
                Send Us Your CV →
              </a>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
