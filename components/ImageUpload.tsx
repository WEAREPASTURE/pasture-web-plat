"use client"

import React, { useState, useRef } from 'react'
import { getResponsiveImageUrls } from '@/lib/cloudinary'

interface ImageUploadProps {
  onUpload: (result: {
    public_id: string
    secure_url: string
    width: number
    height: number
    bytes: number
  }) => void
  onError?: (error: string) => void
  folder?: string
  maxFiles?: number
  className?: string
  children?: React.ReactNode
}

export default function ImageUpload({
  onUpload,
  onError,
  folder = 'pasture-marketplace',
  maxFiles = 1,
  className = '',
  children
}: ImageUploadProps) {
  const [isUploading, setIsUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files
    if (!files || files.length === 0) return

    if (files.length > maxFiles) {
      onError?.(`Maximum ${maxFiles} file(s) allowed`)
      return
    }

    setIsUploading(true)
    setUploadProgress(0)

    try {
      for (let i = 0; i < files.length; i++) {
        const file = files[i]
        
        // Validate file type
        const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif']
        if (!allowedTypes.includes(file.type)) {
          throw new Error('Invalid file type. Only images are allowed.')
        }

        // Validate file size (10MB max)
        const maxSize = 10 * 1024 * 1024 // 10MB
        if (file.size > maxSize) {
          throw new Error('File too large. Maximum size is 10MB.')
        }

        // Create form data
        const formData = new FormData()
        formData.append('file', file)
        formData.append('folder', folder)

        // Upload file
        const response = await fetch('/api/upload', {
          method: 'POST',
          body: formData
        })

        const result = await response.json()

        if (!result.success) {
          throw new Error(result.error || 'Upload failed')
        }

        // Simulate progress
        setUploadProgress(((i + 1) / files.length) * 100)

        // Call success callback
        onUpload(result)
      }
    } catch (error) {
      console.error('Upload error:', error)
      onError?.(error instanceof Error ? error.message : 'Upload failed')
    } finally {
      setIsUploading(false)
      setUploadProgress(0)
      // Reset file input
      if (fileInputRef.current) {
        fileInputRef.current.value = ''
      }
    }
  }

  const handleClick = () => {
    fileInputRef.current?.click()
  }

  return (
    <div className={className}>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        multiple={maxFiles > 1}
        onChange={handleFileSelect}
        className="hidden"
      />
      
      <div onClick={handleClick} className="cursor-pointer">
        {children || (
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-primary transition-colors">
            <svg
              className="mx-auto h-12 w-12 text-gray-400"
              stroke="currentColor"
              fill="none"
              viewBox="0 0 48 48"
            >
              <path
                d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <p className="mt-2 text-sm text-gray-600">
              {isUploading ? 'Uploading...' : 'Click to upload images'}
            </p>
            {isUploading && (
              <div className="mt-2">
                <div className="bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-primary h-2 rounded-full transition-all duration-300"
                    style={{ width: `${uploadProgress}%` }}
                  />
                </div>
                <p className="text-xs text-gray-500 mt-1">{Math.round(uploadProgress)}%</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

// Helper component for displaying uploaded images
export function ImagePreview({ 
  publicId, 
  alt = 'Uploaded image',
  className = '',
  size = 'medium'
}: {
  publicId: string
  alt?: string
  className?: string
  size?: 'thumbnail' | 'small' | 'medium' | 'large' | 'original'
}) {
  const urls = getResponsiveImageUrls(publicId)
  const src = urls[size]

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading="lazy"
    />
  )
}

