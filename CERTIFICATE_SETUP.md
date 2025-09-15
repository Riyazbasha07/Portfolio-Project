# Certificate Setup Guide

## How to Add Your Certificates

### 1. Add Certificate Images
Place your certificate images in the `/public/images/` folder with the following names:
- `tap-academy-certificate.jpg` - TAP Academy Full Stack Web Development certificate
- `udemy-certificate.jpg` - Udemy Web Development certificate
- `skill-dzire-certificate.jpg` - Skill Dzire Full Stack Java certificate

**Supported formats:** `.jpg`, `.jpeg`, `.png`

### 2. Add Certificate Verification Links (Optional)
If your certificates have online verification URLs, you can add them:

1. Open `/src/components/Education.jsx`
2. Find the `certifications` array (around line 44)
3. Add your verification URLs to the `certificateLink` property for each certificate:

```javascript
certificateLink: 'https://your-verification-url-here.com'
```

Example:
```javascript
{
  id: 2,
  title: 'Web Development',
  institution: 'UDEMY',
  // ... other properties
  certificateLink: 'https://www.udemy.com/certificate/UC-abc123xyz'
}
```

## Features Implemented

✅ **Clickable Certificate Cards**: Click on any certificate card to view details
✅ **Modal Display**: Beautiful modal popup showing:
   - Certificate title and institution
   - Certificate description
   - Certificate image (full size)
   - Close button
✅ **Verification Links**: Optional external links to verify certificates online
✅ **Responsive Design**: Works perfectly on all screen sizes
✅ **Smooth Animations**: Professional transitions and hover effects
✅ **Fallback Images**: Placeholder shown if certificate image is missing

## How It Works

1. **Click a Certificate Card**: The card has a hover effect showing "View Certificate"
2. **Modal Opens**: A full-screen modal displays with:
   - Header with certificate details
   - Description of what was learned
   - Full certificate image
   - Optional verification button
3. **Close Modal**: Click the X button, Close button, or click outside the modal

## Troubleshooting

- **Images not showing?** 
  - Make sure images are in `/public/images/` folder
  - Check file names match exactly (case-sensitive)
  - Supported formats: `.jpg`, `.jpeg`, `.png`

- **Verification links not working?**
  - Ensure you've added the full URL including `https://`
  - Test the link in a browser first

## Next Steps

1. Add your actual certificate images to `/public/images/`
2. (Optional) Add verification URLs in the Education.jsx file
3. The portfolio will automatically display your certificates!