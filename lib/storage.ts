import { uploadImage as cloudinaryUpload, deleteImage as cloudinaryDelete } from '@/lib/cloudinary'

export async function uploadImage(file: File, path: string): Promise<string> {
  try {
    // Extract folder from path (e.g., "products/user123/image.jpg" -> "products")
    const pathParts = path.split('/')
    const folder = pathParts.length > 1 ? pathParts[0] : 'pasture-marketplace'
    
    const result = await cloudinaryUpload(file, folder)
    
    if (!result.success) {
      throw new Error(result.error || 'Upload failed')
    }
    
    return result.secure_url || ''
  } catch (error) {
    console.error('Error uploading image:', error)
    throw error
  }
}

export async function deleteImage(publicId: string): Promise<void> {
  try {
    const result = await cloudinaryDelete(publicId)
    
    if (!result.success) {
      throw new Error(result.error || 'Delete failed')
    }
  } catch (error) {
    console.error('Error deleting image:', error)
    throw error
  }
}

// Validate image file
export function validateImageFile(file: File): { valid: boolean; error?: string } {
  // Check file type
  const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp']
  if (!validTypes.includes(file.type)) {
    return { valid: false, error: 'Invalid file type. Please upload a JPG, PNG, GIF, or WebP image.' }
  }
  
  // Check file size (5MB max)
  const maxSize = 5 * 1024 * 1024 // 5MB in bytes
  if (file.size > maxSize) {
    return { valid: false, error: 'File size too large. Maximum size is 5MB.' }
  }
  
  return { valid: true }
}
