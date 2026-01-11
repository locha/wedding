# Ankit & Spandita Wedding Website

A beautiful wedding website for our traditional Rajasthani wedding celebration.

**Wedding Date:** February 4, 2026  
**Location:** Ajmer, Rajasthan

---

## How to Change the Hero Image

Your pre-wedding photo will appear as the full-screen background on the home page.

### Step 1: Add Your Photo

Save your photo to:
```
public/images/hero.jpg
```

**Supported formats:** `.jpg`, `.jpeg`, `.png`, `.webp`

### Step 2: (Optional) Use a Different File Name

If your photo has a different name, edit `app/page.tsx` and find this line:

```javascript
backgroundImage: `url('/images/hero.jpg')`,
```

Change `hero.jpg` to your file name, for example:
```javascript
backgroundImage: `url('/images/ankit-spandita.jpg')`,
```

### Tips for Best Results

- **Recommended size:** At least 1920x1080 pixels
- **Orientation:** Landscape works best for desktop, but the image will center on mobile
- **Style:** Photos with darker areas at bottom work well (text appears there)

---

## How to Update Content

### Venue Details
Edit `app/venue/page.tsx` to add your actual venue names and addresses.

### Your Story
Edit `app/story/page.tsx` to add your love story and timeline.

### Add More Photos
Place photos in `public/images/` and reference them in your pages.

---

## Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

---

## Tech Stack

- Next.js 14
- Tailwind CSS
- Framer Motion
- Traditional Indian SVG icons

---

Made with ❤️ for Ankit & Spandita's wedding
