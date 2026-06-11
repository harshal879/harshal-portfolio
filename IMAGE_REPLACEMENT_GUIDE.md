# Image Replacement Guide

This guide will help you easily replace placeholder images with your own photos.

## Folder Structure

All images are organized in the following structure:

```
src/assets/images/
├── profile/        # Your profile photos
├── gallery/        # Gallery images
└── projects/       # Project screenshots
```

## How to Replace Images

### Step 1: Add Your Images

1. Add your images to the appropriate folders:
   - Profile photos → `src/assets/images/profile/`
   - Gallery images → `src/assets/images/gallery/`
   - Project screenshots → `src/assets/images/projects/`

### Step 2: Import Your Images

At the top of the component file, add import statements:

```tsx
import myProfilePhoto from "../../assets/images/profile/my-photo.jpg";
import aboutPhoto from "../../assets/images/profile/about-photo.jpg";
```

### Step 3: Replace Image URLs

Replace the Unsplash URLs with your imported images:

**Before:**
```tsx
<img src="https://images.unsplash.com/..." alt="Profile" />
```

**After:**
```tsx
<img src={myProfilePhoto} alt="Profile" />
```

## Component-Specific Instructions

### Hero Section (src/app/components/Hero.tsx)

**Lines to update:**
- Line 58-65: Main profile image
- Line 73: Your name
- Line 81: Your tagline
- Line 88-91: Your description

### About Section (src/app/components/About.tsx)

**Lines to update:**
- Line 49-57: About section image
- Line 68: Bio title
- Line 70-81: Your biography text

### Projects Section (src/app/components/Projects.tsx)

**Lines to update:**
- Line 15-78: Update the `projects` array with your own projects
- Replace `image` URLs with your project screenshots
- Update `title`, `description`, `tech`, `demo`, and `github` links

### Gallery Section (src/app/components/Gallery.tsx)

**Lines to update:**
- Line 22-30: Replace the `galleryImages` array with your own images

### Contact Section (src/app/components/Contact.tsx)

**Lines to update:**
- Line 25: Your email
- Line 31: Your phone number
- Line 36: Your location

### Timeline Section (src/app/components/Timeline.tsx)

**Lines to update:**
- Line 12-53: Update the `timelineItems` array with your own milestones

### Testimonials Section (src/app/components/Testimonials.tsx)

**Lines to update:**
- Line 11-46: Update the `testimonials` array with real client testimonials

## Customization Tips

### Colors

The portfolio uses a violet/fuchsia gradient theme. To change colors:

1. Search for: `from-violet-` and `to-fuchsia-`
2. Replace with your preferred Tailwind colors

Example:
```tsx
// Change from violet/fuchsia to blue/cyan
from-violet-600 to-fuchsia-600  →  from-blue-600 to-cyan-600
```

### Text Content

All text content is marked with comments like:
```tsx
{/* REPLACE WITH YOUR NAME */}
```

Search for "REPLACE" in each file to find all customization points.

### Social Links

Update social media links in:
- Hero.tsx (lines 107-109)
- Contact.tsx (lines 43-45)

### Adding More Projects

To add more projects, simply add new objects to the `projects` array in `Projects.tsx`:

```tsx
{
  id: 7,
  title: "Your New Project",
  description: "Project description",
  image: yourProjectImage,
  category: "Web",
  tech: ["React", "TypeScript"],
  demo: "https://...",
  github: "https://...",
}
```

### Adding More Gallery Images

Add new images to the `galleryImages` array in `Gallery.tsx`:

```tsx
import newImage from "../../assets/images/gallery/new-image.jpg";

const galleryImages = [
  newImage,
  // ... other images
];
```

## Need Help?

- All customizable content is marked with comments
- Use the file structure above to organize your images
- Keep image file sizes optimized (recommended: under 500KB per image)
- Supported formats: JPG, PNG, WebP, SVG

## Quick Checklist

- [ ] Replace profile image in Hero section
- [ ] Replace about image in About section
- [ ] Update name, tagline, and bio
- [ ] Add project screenshots and update project data
- [ ] Add gallery images
- [ ] Update contact information
- [ ] Update social media links
- [ ] Update timeline with your milestones
- [ ] Add real testimonials (if available)
- [ ] Test all images load correctly

Happy customizing! 🚀
