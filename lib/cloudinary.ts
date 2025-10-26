import { v2 as cloudinary } from 'cloudinary'

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true
})

export { cloudinary }

// Helper function to upload images
export const uploadImage = async (file: File | Buffer, folder: string = 'pasture-marketplace') => {
  try {
    let fileToUpload: string
    
    if (file instanceof File) {
      // Convert File to data URL
      const arrayBuffer = await file.arrayBuffer()
      const base64 = Buffer.from(arrayBuffer).toString('base64')
      fileToUpload = `data:${file.type};base64,${base64}`
    } else {
      // Convert Buffer to data URL
      const base64 = file.toString('base64')
      fileToUpload = `data:image/jpeg;base64,${base64}`
    }
    
    const result = await cloudinary.uploader.upload(fileToUpload, {
      folder,
      resource_type: 'auto',
      quality: 'auto',
      fetch_format: 'auto',
      transformation: [
        { width: 1200, height: 1200, crop: 'limit' },
        { quality: 'auto' }
      ]
    })
    
    return {
      success: true,
      public_id: result.public_id,
      secure_url: result.secure_url,
      width: result.width,
      height: result.height,
      bytes: result.bytes
    }
  } catch (error) {
    console.error('Cloudinary upload error:', error)
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Upload failed'
    }
  }
}

// Helper function to delete images
export const deleteImage = async (publicId: string) => {
  try {
    const result = await cloudinary.uploader.destroy(publicId)
    return {
      success: result.result === 'ok',
      result: result.result
    }
  } catch (error) {
    console.error('Cloudinary delete error:', error)
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Delete failed'
    }
  }
}

// Helper function to get optimized image URL
export const getOptimizedImageUrl = (
  publicId: string,
  options: {
    width?: number
    height?: number
    crop?: string
    quality?: string | number
    format?: string
  } = {}
) => {
  const {
    width,
    height,
    crop = 'limit',
    quality = 'auto',
    format = 'auto'
  } = options

  return cloudinary.url(publicId, {
    width,
    height,
    crop,
    quality,
    format,
    secure: true
  })
}

// Helper function to get responsive image URLs
export const getResponsiveImageUrls = (publicId: string) => {
  const baseUrl = cloudinary.url(publicId, {
    quality: 'auto',
    format: 'auto',
    secure: true
  })

  return {
    thumbnail: cloudinary.url(publicId, {
      width: 150,
      height: 150,
      crop: 'fill',
      quality: 'auto',
      format: 'auto',
      secure: true
    }),
    small: cloudinary.url(publicId, {
      width: 300,
      height: 300,
      crop: 'limit',
      quality: 'auto',
      format: 'auto',
      secure: true
    }),
    medium: cloudinary.url(publicId, {
      width: 600,
      height: 600,
      crop: 'limit',
      quality: 'auto',
      format: 'auto',
      secure: true
    }),
    large: cloudinary.url(publicId, {
      width: 1200,
      height: 1200,
      crop: 'limit',
      quality: 'auto',
      format: 'auto',
      secure: true
    }),
    original: baseUrl
  }
}
