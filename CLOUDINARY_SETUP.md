# 🌤️ Cloudinary Setup Guide

This guide will help you set up Cloudinary for image storage and optimization in your Pasture Marketplace.

## 🚀 Step 1: Create Cloudinary Account

1. **Go to Cloudinary**: https://cloudinary.com/
2. **Sign up** for a free account
3. **Verify your email** address

## 🔑 Step 2: Get Your API Credentials

1. **Log in** to your Cloudinary dashboard
2. **Go to Dashboard**: https://cloudinary.com/console
3. **Copy your credentials**:
   - **Cloud Name**: Found in the dashboard
   - **API Key**: Found in the dashboard  
   - **API Secret**: Found in the dashboard

## ⚙️ Step 3: Add Environment Variables to Vercel

Add these environment variables to your Vercel project:

### **Required Variables:**
```
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

### **How to Add to Vercel:**
1. Go to your Vercel dashboard
2. Select your project
3. Go to **Settings** → **Environment Variables**
4. Add each variable with its value
5. **Redeploy** your project

## 🧪 Step 4: Test the Integration

Once deployed, you can test image uploads:

1. **Go to any product creation page**
2. **Upload an image** using the new upload component
3. **Check Cloudinary dashboard** to see uploaded images

## 🎯 Features You Get

### **Automatic Optimization:**
- ✅ **Format optimization** (WebP, AVIF when supported)
- ✅ **Quality optimization** (auto-adjusts based on content)
- ✅ **Responsive images** (multiple sizes)
- ✅ **Lazy loading** support

### **Image Transformations:**
- ✅ **Auto-cropping** and resizing
- ✅ **Thumbnail generation** (150x150)
- ✅ **Small images** (300x300)
- ✅ **Medium images** (600x600)
- ✅ **Large images** (1200x1200)

### **CDN Delivery:**
- ✅ **Global CDN** for fast loading
- ✅ **Automatic compression**
- ✅ **Progressive JPEG** support

## 📁 Folder Structure

Images will be organized in Cloudinary as:
```
pasture-marketplace/
├── products/
│   ├── product-123/
│   │   ├── main-image.jpg
│   │   └── gallery-1.jpg
├── traders/
│   ├── trader-456/
│   │   └── profile.jpg
└── general/
    └── placeholder.jpg
```

## 🔧 Usage Examples

### **Upload Images:**
```tsx
import ImageUpload from '@/components/ImageUpload'

<ImageUpload
  onUpload={(result) => {
    console.log('Uploaded:', result.secure_url)
  }}
  folder="products"
  maxFiles={5}
/>
```

### **Display Images:**
```tsx
import { ImagePreview } from '@/components/ImageUpload'

<ImagePreview
  publicId="pasture-marketplace/products/image-123"
  size="medium"
  className="w-full h-64 object-cover"
/>
```

### **Get Optimized URLs:**
```tsx
import { getOptimizedImageUrl } from '@/lib/cloudinary'

const thumbnailUrl = getOptimizedImageUrl('image-123', {
  width: 150,
  height: 150,
  crop: 'fill'
})
```

## 🚨 Important Notes

### **Free Tier Limits:**
- **25 GB storage**
- **25 GB bandwidth/month**
- **1,000 transformations/month**

### **Security:**
- ✅ **API Secret** is server-side only
- ✅ **Upload restrictions** by file type and size
- ✅ **Folder organization** for better management

### **Performance:**
- ✅ **Automatic optimization** reduces file sizes by 30-50%
- ✅ **CDN delivery** improves loading speeds
- ✅ **Responsive images** reduce bandwidth usage

## 🆘 Troubleshooting

### **Common Issues:**

1. **"Cloudinary not configured"**
   - Check environment variables are set
   - Redeploy after adding variables

2. **"Upload failed"**
   - Check file size (max 10MB)
   - Check file type (images only)
   - Check API credentials

3. **"Images not loading"**
   - Check public_id format
   - Verify Cloudinary account is active

### **Need Help?**
- **Cloudinary Docs**: https://cloudinary.com/documentation
- **Support**: https://support.cloudinary.com/

## 🎉 You're All Set!

Once configured, your marketplace will have:
- **Professional image handling**
- **Automatic optimization**
- **Fast global delivery**
- **Responsive images**
- **Easy management**

Your images will load faster and look better! 🚀

