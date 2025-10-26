"use client"

import React, { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/AuthContext'
import { TraderLayout } from '@/components/layout/TraderLayout'
import { Plus, Edit, Trash2, Package, Save } from 'lucide-react'
import { 
  createShippingProfile, 
  getTraderShippingProfiles, 
  updateShippingProfile, 
  deleteShippingProfile, 
  ShippingProfile 
} from '@/lib/firebase/shipping-profiles'

export default function TraderShippingPage() {
  const { profile } = useAuth()
  const router = useRouter()
  const [profiles, setProfiles] = useState<ShippingProfile[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isCreating, setIsCreating] = useState(false)
  const [editingProfile, setEditingProfile] = useState<ShippingProfile | null>(null)
  const [isSaving, setIsSaving] = useState(false)

  const [profileData, setProfileData] = useState({
    name: '',
    baseCost: '',
    costPerItem: '',
    freeShippingThreshold: '',
    estimatedDays: '',
    regions: ['UK'] as string[]
  })

  useEffect(() => {
    if (profile && profile.uid) {
      loadShippingProfiles()
    }
  }, [profile])

  const loadShippingProfiles = async () => {
    if (!profile?.uid) return
    
    setIsLoading(true)
    try {
      const traderProfiles = await getTraderShippingProfiles(profile.uid)
      setProfiles(traderProfiles)
    } catch (error) {
      console.error('Error loading shipping profiles:', error)
      alert('Failed to load shipping profiles')
    } finally {
      setIsLoading(false)
    }
  }

  const handleCreateProfile = async () => {
    if (!profile?.uid) return
    
    if (!profileData.name || !profileData.baseCost || !profileData.estimatedDays) {
      alert('Please fill in all required fields')
      return
    }

    setIsSaving(true)
    try {
      const data = {
        traderId: profile.uid,
        name: profileData.name,
        baseRate: parseFloat(profileData.baseCost),
        freeShippingThreshold: profileData.freeShippingThreshold ? parseFloat(profileData.freeShippingThreshold) : undefined,
        processingTime: parseInt(profileData.estimatedDays),
        isActive: true,
        description: '',
        weightRates: [],
        zones: []
      }

      if (editingProfile) {
        await updateShippingProfile(editingProfile.id!, data)
      } else {
        await createShippingProfile(data)
      }

      setIsCreating(false)
      setEditingProfile(null)
      setProfileData({
        name: '',
        baseCost: '',
        costPerItem: '',
        freeShippingThreshold: '',
        estimatedDays: '',
        regions: ['UK']
      })
      await loadShippingProfiles()
    } catch (error) {
      console.error('Error saving shipping profile:', error)
      alert('Failed to save shipping profile')
    } finally {
      setIsSaving(false)
    }
  }

  const handleEditProfile = (profileToEdit: ShippingProfile) => {
    setEditingProfile(profileToEdit)
    setProfileData({
      name: profileToEdit.name,
      baseCost: profileToEdit.baseRate.toString(),
      costPerItem: '0', // TODO: Add costPerItem to interface
      freeShippingThreshold: profileToEdit.freeShippingThreshold?.toString() || '',
      estimatedDays: profileToEdit.processingTime.toString(),
      regions: [] // TODO: Add regions to interface
    })
    setIsCreating(true)
  }

  const handleDeleteProfile = async (profileId: string) => {
    if (!confirm('Are you sure you want to delete this shipping profile?')) {
      return
    }

    try {
      await deleteShippingProfile(profileId)
      await loadShippingProfiles()
    } catch (error) {
      console.error('Error deleting shipping profile:', error)
      alert('Failed to delete shipping profile')
    }
  }

  if (!profile || profile.role !== 'vendor') {
    if (typeof window !== 'undefined') {
      router.push('/auth/login')
    }
    return null
  }

  return (
    <TraderLayout currentPage="shipping">
      <div className="min-h-screen bg-gray-50">
        <header className="bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Shipping Profiles</h1>
                <p className="text-sm text-gray-600">Manage shipping rates and delivery options</p>
              </div>
              <button
                onClick={() => setIsCreating(true)}
                className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-md hover:bg-primary/90"
              >
                <Plus className="w-5 h-5" />
                Create Profile
              </button>
            </div>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {isLoading ? (
            <div className="bg-white rounded-lg shadow-sm p-12 text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
              <p className="text-gray-600">Loading shipping profiles...</p>
            </div>
          ) : isCreating ? (
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">
                {editingProfile ? 'Edit Shipping Profile' : 'Create Shipping Profile'}
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Profile Name *
                  </label>
                  <input
                    type="text"
                    value={profileData.name}
                    onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                    placeholder="e.g., Standard UK Delivery"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Estimated Delivery Days *
                  </label>
                  <input
                    type="number"
                    value={profileData.estimatedDays}
                    onChange={(e) => setProfileData({ ...profileData, estimatedDays: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                    placeholder="3-5"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Base Cost (£) *
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={profileData.baseCost}
                    onChange={(e) => setProfileData({ ...profileData, baseCost: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                    placeholder="4.50"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Cost Per Additional Item (£)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={profileData.costPerItem}
                    onChange={(e) => setProfileData({ ...profileData, costPerItem: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                    placeholder="0.50"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Free Shipping Over (£) (Optional)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={profileData.freeShippingThreshold}
                    onChange={(e) => setProfileData({ ...profileData, freeShippingThreshold: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                    placeholder="Leave empty for no free shipping"
                  />
                  <p className="text-xs text-gray-500 mt-1">Leave empty if you don't offer free shipping</p>
                </div>
              </div>

              <div className="flex justify-end gap-3 mt-6">
                <button
                  onClick={() => {
                    setIsCreating(false)
                    setEditingProfile(null)
                    setProfileData({
                      name: '',
                      baseCost: '',
                      costPerItem: '',
                      freeShippingThreshold: '',
                      estimatedDays: '',
                      regions: ['UK']
                    })
                  }}
                  className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  onClick={handleCreateProfile}
                  disabled={isSaving}
                  className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Save className="w-4 h-4" />
                  {isSaving ? 'Saving...' : editingProfile ? 'Update' : 'Create'} Profile
                </button>
              </div>
            </div>
          ) : (
            <>
              {profiles.length === 0 ? (
                <div className="bg-white rounded-lg shadow-sm p-12 text-center">
                  <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">No shipping profiles yet</h3>
                  <p className="text-gray-600 mb-6">Create your first shipping profile to define delivery rates</p>
                  <button
                    onClick={() => setIsCreating(true)}
                    className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-md hover:bg-primary/90"
                  >
                    <Plus className="w-5 h-5" />
                    Create Profile
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {profiles.map((profile) => (
                    <div key={profile.id} className="bg-white rounded-lg shadow-sm p-6">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-gray-900 mb-2">{profile.name}</h3>
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                            <div>
                              <span className="text-gray-600">Base Cost:</span>
                              <p className="font-medium">£{profile.baseRate.toFixed(2)}</p>
                            </div>
                            <div>
                              <span className="text-gray-600">Per Item:</span>
                              <p className="font-medium">£0.00</p>
                            </div>
                            <div>
                              <span className="text-gray-600">Delivery:</span>
                              <p className="font-medium">{profile.processingTime} days</p>
                            </div>
                            <div>
                              <span className="text-gray-600">Free Over:</span>
                              <p className="font-medium">
                                {profile.freeShippingThreshold ? `£${profile.freeShippingThreshold.toFixed(2)}` : 'None'}
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <button 
                            onClick={() => handleEditProfile(profile)}
                            className="text-primary hover:text-primary/80"
                          >
                            <Edit className="w-5 h-5" />
                          </button>
                          <button 
                            onClick={() => handleDeleteProfile(profile.id!)}
                            className="text-red-600 hover:text-red-800"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </main>
      </div>
    </TraderLayout>
  )
}
