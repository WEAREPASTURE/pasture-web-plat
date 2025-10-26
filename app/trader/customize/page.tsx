"use client"

import React, { useState, useEffect } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { TraderLayout } from '@/components/layout/TraderLayout'
import { ShopCustomization, CustomizationBlock } from '@/lib/shop-customization/types'
import { getDefaultCustomization, reorderBlocks, toggleBlock, updateBlockConfig } from '@/lib/shop-customization/defaults'
import { saveShopCustomization, loadShopCustomization, publishShopCustomization } from '@/lib/firebase/shop-customization'

export default function CustomizeShopPage() {
  const { profile } = useAuth()
  const [customization, setCustomization] = useState<ShopCustomization>(getDefaultCustomization())
  const [selectedBlock, setSelectedBlock] = useState<string | null>(null)
  const [isSaving, setIsSaving] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [hasChanges, setHasChanges] = useState(false)

  useEffect(() => {
    if (profile && profile.uid) {
      loadCustomization()
    }
  }, [profile])

  const loadCustomization = async () => {
    if (!profile?.uid) return
    
    setIsLoading(true)
    try {
      const savedCustomization = await loadShopCustomization(profile.uid)
      if (savedCustomization) {
        setCustomization(savedCustomization)
      }
    } catch (error) {
      console.error('Error loading customization:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleSave = async () => {
    if (!profile?.uid) return
    
    setIsSaving(true)
    try {
      await saveShopCustomization({ ...customization, traderId: profile.uid, isPublished: false })
      setHasChanges(false)
      alert('Customization saved successfully!')
    } catch (error) {
      console.error('Error saving customization:', error)
      alert('Failed to save customization')
    } finally {
      setIsSaving(false)
    }
  }

  const handlePublish = async () => {
    if (!profile?.uid) return
    
    if (!confirm('Publish this customization? Your shop will be updated with these changes.')) {
      return
    }

    setIsSaving(true)
    try {
      await publishShopCustomization(profile.uid)
      setHasChanges(false)
      alert('Shop published successfully!')
    } catch (error) {
      console.error('Error publishing shop:', error)
      alert('Failed to publish shop')
    } finally {
      setIsSaving(false)
    }
  }

  const handleBlockReorder = (sourceIndex: number, destinationIndex: number) => {
    const reorderedBlocks = reorderBlocks(customization.blocks, sourceIndex, destinationIndex)
    setCustomization({ ...customization, blocks: reorderedBlocks })
    setHasChanges(true)
  }

  const handleBlockToggle = (blockId: string) => {
    const toggledBlocks = toggleBlock(customization.blocks, blockId)
    setCustomization({ ...customization, blocks: toggledBlocks })
    setHasChanges(true)
  }

  const enabledBlocks = customization.blocks.filter(b => b.enabled)

  return (
    <TraderLayout currentPage="customize">
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <header className="bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <h1 className="text-2xl font-bold text-gray-900">Customize Shop</h1>
              <div className="flex items-center gap-3">
                {hasChanges && (
                  <span className="text-sm text-orange-600">Unsaved changes</span>
                )}
                <button
                  onClick={handleSave}
                  disabled={isSaving || !hasChanges}
                  className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSaving ? 'Saving...' : 'Save Draft'}
                </button>
                <button
                  onClick={handlePublish}
                  disabled={isSaving}
                  className="px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSaving ? 'Publishing...' : 'Publish'}
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {isLoading ? (
            <div className="bg-white rounded-lg shadow-sm p-12 text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
              <p className="text-gray-600">Loading customization...</p>
            </div>
          ) : (
            <div className="grid grid-cols-12 gap-6">
            {/* Left Sidebar - Blocks */}
            <div className="col-span-3">
               <div className="bg-white rounded-lg shadow-sm p-4">
                 <h2 className="text-lg font-semibold text-gray-900 mb-4">Customization Blocks</h2>
                 
                 {/* Visual Settings */}
                 <div className="mb-6 pb-6 border-b">
                   <h3 className="text-sm font-medium text-gray-700 mb-3">Visual Settings</h3>
                   <div className="space-y-3">
                     <div>
                       <label className="block text-xs font-medium text-gray-700 mb-1">
                         Layout
                       </label>
                       <select
                         value={customization.layout}
                         onChange={(e) => {
                           setCustomization({ ...customization, layout: e.target.value as any })
                           setHasChanges(true)
                         }}
                         className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md"
                       >
                         <option value="grid">Grid</option>
                         <option value="masonry">Masonry</option>
                         <option value="list">List</option>
                       </select>
                     </div>

                     <div>
                       <label className="block text-xs font-medium text-gray-700 mb-1">
                         Button Shape
                       </label>
                       <select
                         value={customization.buttonShape}
                         onChange={(e) => {
                           setCustomization({ ...customization, buttonShape: e.target.value as any })
                           setHasChanges(true)
                         }}
                         className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md"
                       >
                         <option value="square">Square</option>
                         <option value="rounded">Rounded</option>
                         <option value="pill">Pill</option>
                       </select>
                     </div>

                     <div>
                       <label className="flex items-center gap-2">
                         <input
                           type="checkbox"
                           checked={customization.buttonShadow}
                           onChange={(e) => {
                             setCustomization({ ...customization, buttonShadow: e.target.checked })
                             setHasChanges(true)
                           }}
                           className="rounded border-gray-300"
                         />
                         <span className="text-xs font-medium text-gray-700">Button Shadow</span>
                       </label>
                     </div>

                     <div>
                       <label className="block text-xs font-medium text-gray-700 mb-1">
                         Primary Color
                       </label>
                       {customization.blocks.some(b => b.type === 'colorPalette' && b.enabled) ? (
                         (() => {
                           const colorBlock = customization.blocks.find(b => b.type === 'colorPalette')
                           const colorConfig = colorBlock?.config as any
                           return (
                             <div className="flex gap-2 items-center">
                             <div className="relative h-8 w-16 rounded border border-gray-300 overflow-hidden cursor-pointer">
                               <input
                                 type="color"
                                 value={colorConfig?.primaryColor || '#f58abf'}
                                 onChange={(e) => {
                                   const updatedBlocks = customization.blocks.map(block => 
                                     block.type === 'colorPalette' 
                                       ? { ...block, config: { ...block.config as any, primaryColor: e.target.value } }
                                       : block
                                   )
                                   setCustomization({ ...customization, blocks: updatedBlocks })
                                   setHasChanges(true)
                                 }}
                                 className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                               />
                               <div 
                                 className="absolute inset-0"
                                 style={{ backgroundColor: colorConfig?.primaryColor || '#f58abf' }}
                               />
                             </div>
                             <input
                               type="text"
                               value={colorConfig?.primaryColor || '#f58abf'}
                               onChange={(e) => {
                                 const updatedBlocks = customization.blocks.map(block => 
                                   block.type === 'colorPalette' 
                                     ? { ...block, config: { ...block.config as any, primaryColor: e.target.value } }
                                     : block
                                 )
                                 setCustomization({ ...customization, blocks: updatedBlocks })
                                 setHasChanges(true)
                               }}
                               className="flex-1 px-2 py-1 text-xs border border-gray-300 rounded"
                               placeholder="#f58abf"
                             />
                           </div>
                        )
                      })()
                    ) : (
                      <p className="text-xs text-gray-500">Enable Color Palette block</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      Accent Color
                    </label>
                    {customization.blocks.some(b => b.type === 'colorPalette' && b.enabled) ? (
                      (() => {
                        const colorBlock = customization.blocks.find(b => b.type === 'colorPalette')
                        const colorConfig = colorBlock?.config as any
                        return (
                          <div className="flex gap-2 items-center">
                             <div className="relative h-8 w-16 rounded border border-gray-300 overflow-hidden cursor-pointer">
                               <input
                                 type="color"
                                 value={colorConfig?.accentColor || '#e06fa3'}
                                 onChange={(e) => {
                                   const updatedBlocks = customization.blocks.map(block => 
                                     block.type === 'colorPalette' 
                                       ? { ...block, config: { ...block.config as any, accentColor: e.target.value } }
                                       : block
                                   )
                                   setCustomization({ ...customization, blocks: updatedBlocks })
                                   setHasChanges(true)
                                 }}
                                 className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                               />
                               <div 
                                 className="absolute inset-0"
                                 style={{ backgroundColor: colorConfig?.accentColor || '#e06fa3' }}
                               />
                             </div>
                             <input
                               type="text"
                               value={colorConfig?.accentColor || '#e06fa3'}
                               onChange={(e) => {
                                 const updatedBlocks = customization.blocks.map(block => 
                                   block.type === 'colorPalette' 
                                     ? { ...block, config: { ...block.config as any, accentColor: e.target.value } }
                                     : block
                                 )
                                 setCustomization({ ...customization, blocks: updatedBlocks })
                                 setHasChanges(true)
                               }}
                               className="flex-1 px-2 py-1 text-xs border border-gray-300 rounded"
                               placeholder="#e06fa3"
                             />
                           </div>
                        )
                      })()
                    ) : (
                      <p className="text-xs text-gray-500">Enable Color Palette block</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Blocks List */}
              <h3 className="text-sm font-medium text-gray-700 mb-3">Active Blocks</h3>
              <div className="space-y-2">
                {customization.blocks.map((block, index) => (
                  <div
                    key={block.id}
                    onClick={() => setSelectedBlock(block.id)}
                    className={`p-3 rounded-lg border-2 cursor-pointer transition-colors ${
                      selectedBlock === block.id
                        ? 'border-primary bg-primary/5'
                        : block.enabled
                        ? 'border-green-200 bg-green-50 hover:border-green-300'
                        : 'border-gray-200 bg-gray-50 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-medium text-gray-900 capitalize">
                          {block.type.replace(/([A-Z])/g, ' $1').trim()}
                        </h4>
                        {!block.enabled && (
                          <p className="text-xs text-gray-500 mt-1">Disabled</p>
                        )}
                      </div>
                      <input
                        type="checkbox"
                        checked={block.enabled}
                        onChange={(e) => {
                          e.stopPropagation()
                          handleBlockToggle(block.id)
                        }}
                        onClick={(e) => e.stopPropagation()}
                        className="rounded border-gray-300 mt-0.5"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Center - Live Preview */}
          <div className="col-span-6">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Preview</h2>
              
              {/* Preview Area */}
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 min-h-[600px] bg-white">
                <div className="space-y-4">
                  {enabledBlocks.map((block) => (
                    <div
                      key={block.id}
                      onClick={() => setSelectedBlock(block.id)}
                      className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                        selectedBlock === block.id
                          ? 'border-primary bg-primary/5'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <h3 className="text-sm font-semibold text-gray-900 mb-2 capitalize">
                        {block.type.replace(/([A-Z])/g, ' $1').trim()}
                      </h3>
                      {block.type === 'heroBanner' && 'ctaType' in block.config && (
                         <div className="h-48 bg-gradient-to-r from-primary to-primary/60 rounded-lg flex items-center justify-center">
                           <span className="text-white font-semibold">
                             {block.config.ctaType === 'internal' ? 'Internal CTA' : 'External Link'}
                           </span>
                         </div>
                       )}
                       {block.type === 'shopStory' && 'content' in block.config && (
                         <div className="space-y-2">
                           <p className="text-sm text-gray-600">
                             {block.config.content || 'Your shop story will appear here...'}
                           </p>
                           {'collapsible' in block.config && block.config.collapsible && (
                             <button className="text-xs text-primary">Collapsible Section</button>
                           )}
                         </div>
                       )}
                       {block.type === 'featuredProducts' && 'productIds' in block.config && (
                         <div className="space-y-2">
                           <div className="grid grid-cols-3 gap-2">
                             {[1, 2, 3].map((i) => (
                               <div key={i} className="h-24 bg-gray-200 rounded flex flex-col items-center justify-center relative">
                                 {'showNewBadge' in block.config && block.config.showNewBadge && (
                                   <span className="absolute top-1 right-1 bg-green-500 text-white text-xs px-1 rounded">NEW</span>
                                 )}
                                 <span className="text-xs text-gray-500">Product</span>
                               </div>
                             ))}
                           </div>
                           {'autoPlay' in block.config && block.config.autoPlay && (
                             <p className="text-xs text-gray-500 text-center">Auto-play: {'autoplayDelay' in block.config ? block.config.autoplayDelay / 1000 : 5}s</p>
                           )}
                         </div>
                       )}
                       {block.type === 'reviewsShowcase' && 'reviewIds' in block.config && (
                         <div className="space-y-2">
                           {'showAverage' in block.config && block.config.showAverage && (
                             <div className="flex items-center gap-2">
                               <span className="text-yellow-400">★★★★★</span>
                               <span className="text-xs text-gray-600">4.8 (123 reviews)</span>
                             </div>
                           )}
                           {'showVerifiedBadge' in block.config && block.config.showVerifiedBadge && (
                             <p className="text-xs text-blue-600">✓ Verified Purchase</p>
                           )}
                         </div>
                       )}
                      {block.type === 'socialLinks' && (
                        <div className="flex gap-2">
                          {['Instagram', 'Twitter', 'Facebook'].map((social) => (
                            <span key={social} className="px-3 py-1 bg-gray-100 rounded text-xs text-gray-600">
                              {social}
                            </span>
                          ))}
                        </div>
                      )}
                      {block.type === 'announcements' && 'message' in block.config && (
                         <div className="bg-yellow-50 border border-yellow-200 rounded px-3 py-2 relative">
                           <p className="text-sm text-yellow-800">
                             {block.config.message || 'Announcement message...'}
                           </p>
                           {'dismissible' in block.config && block.config.dismissible && (
                             <button className="absolute top-2 right-2 text-yellow-700 hover:text-yellow-900">✕</button>
                           )}
                         </div>
                       )}
                      {block.type === 'makerVideo' && (
                        <div className="h-32 bg-gray-200 rounded flex items-center justify-center">
                          <span className="text-sm text-gray-500">Video Placeholder</span>
                        </div>
                      )}
                      {block.type === 'shopPolicies' && (
                        <div className="text-xs text-gray-600">
                          Shipping • Returns • Privacy
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Sidebar - Block Settings */}
          <div className="col-span-3">
            <div className="bg-white rounded-lg shadow-sm p-4">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Block Settings</h2>
              
              {selectedBlock ? (() => {
                const block = customization.blocks.find(b => b.id === selectedBlock)
                if (!block) return null
                
                return (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                        Block Type
                      </label>
                      <p className="text-sm text-gray-900 capitalize">
                        {block.type.replace(/([A-Z])/g, ' $1').trim()}
                      </p>
                    </div>

                    {block.config && Object.keys(block.config).length > 0 && (
                      <>
                        <div className="border-t pt-4">
                          <h4 className="text-sm font-semibold text-gray-900 mb-3">Configuration</h4>
                          
                          {Object.entries(block.config).map(([key, value]) => (
                            <div key={key} className="mb-3">
                              <label className="block text-xs font-medium text-gray-700 mb-1">
                                {key.charAt(0).toUpperCase() + key.slice(1)}
                              </label>
                              {typeof value === 'string' ? (
                                <input
                                  type="text"
                                  value={value}
                                  onChange={(e) => {
                                    const updatedBlocks = customization.blocks.map(b =>
                                      b.id === block.id
                                        ? { ...b, config: { ...b.config, [key]: e.target.value } }
                                        : b
                                    )
                                    setCustomization({ ...customization, blocks: updatedBlocks })
                                    setHasChanges(true)
                                  }}
                                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md"
                                />
                              ) : typeof value === 'number' ? (
                                <input
                                  type="number"
                                  value={value}
                                  onChange={(e) => {
                                    const updatedBlocks = customization.blocks.map(b =>
                                      b.id === block.id
                                        ? { ...b, config: { ...b.config, [key]: Number(e.target.value) } }
                                        : b
                                    )
                                    setCustomization({ ...customization, blocks: updatedBlocks })
                                    setHasChanges(true)
                                  }}
                                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md"
                                />
                              ) : typeof value === 'boolean' ? (
                                <label className="flex items-center gap-2">
                                  <input
                                    type="checkbox"
                                    checked={value}
                                    onChange={(e) => {
                                      const updatedBlocks = customization.blocks.map(b =>
                                        b.id === block.id
                                          ? { ...b, config: { ...b.config, [key]: e.target.checked } }
                                          : b
                                      )
                                      setCustomization({ ...customization, blocks: updatedBlocks })
                                      setHasChanges(true)
                                    }}
                                    className="rounded border-gray-300"
                                  />
                                  <span className="text-xs text-gray-600">{value ? 'Enabled' : 'Disabled'}</span>
                                </label>
                              ) : (
                                <p className="text-xs text-gray-500">{String(value)}</p>
                              )}
                            </div>
                          ))}
                        </div>
                      </>
                    )}
                  </div>
                )
              })() : (
                <p className="text-sm text-gray-500 text-center py-8">
                  Select a block to configure it
                </p>
              )}
            </div>
          </div>
        </div>
          )}
        </div>
      </div>
    </TraderLayout>
  )
}
