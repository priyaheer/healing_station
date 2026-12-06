# Images Directory

This folder contains all images for the Healing Station website.

## Current Structure

Currently, the website uses **gradient placeholders with Font Awesome icons** instead of actual images. This provides a clean, consistent look while maintaining fast load times.

## Adding Real Images

To replace placeholders with actual images:

### 1. Gallery Images (index.html)
Replace `.gallery-placeholder` divs with:
```html
<img src="images/gallery/reception.jpg" alt="Reception Area" class="gallery-item-image">
```

**Recommended images:**
- `reception.jpg` - Reception and waiting area
- `physio-room.jpg` - Physiotherapy treatment suite
- `healing-room.jpg` - Pranic healing therapy rooms
- `garden.jpg` - Wellness garden/outdoor area
- `kangen-station.jpg` - Kangen water station
- `exercise-zone.jpg` - Exercise and rehabilitation area

**Specifications:**
- Format: JPG or WebP
- Dimensions: 1200×900px (4:3 aspect ratio)
- File size: < 200KB each
- Optimization: Use tools like TinyPNG or ImageOptim

### 2. Testimonial Avatars
Replace `.testimonial-avatar` content with:
```html
<img src="images/testimonials/patient-1.jpg" alt="Patient Photo">
```

**Specifications:**
- Format: JPG or WebP  
- Dimensions: 128×128px (1:1 square)
- File size: < 50KB each

### 3. Team Photos (about.html)
Replace `.team-avatar` icons with:
```html
<img src="images/team/dr-kavita.jpg" alt="Dr. Kavita Sinha">
```

**Team members:**
- `dr-kavita.jpg` - Dr. Kavita Sinha
- `arun-mishra.jpg` - Arun Mishra
- `dr-neha.jpg` - Dr. Neha Pandey
- `ramesh-kumar.jpg` - Ramesh Kumar
- `sunita-devi.jpg` - Sunita Devi
- `pooja-agarwal.jpg` - Pooja Agarwal

**Specifications:**
- Format: JPG or WebP
- Dimensions: 256×256px (1:1 square)
- File size: < 80KB each
- Background: Professional, solid color or softly blurred

### 4. Facility Showcase (about.html)
Replace `.facility-image-placeholder` with:
```html
<img src="images/facility/main-hall.jpg" alt="Main Treatment Hall" style="width:100%;height:100%;object-fit:cover;">
```

**Recommended:**
- `main-hall.jpg` - Main treatment hall (16:9)
- `therapy-rooms.jpg` - Individual therapy rooms
- `wellness-garden.jpg` - Outdoor garden space

**Specifications:**
- Main image: 1920×1080px
- Thumbnails: 800×600px
- File size: < 300KB (main), < 150KB (thumbs)

### 5. Hero Image (index.html)
Replace `.hero-img-placeholder` with:
```html
<img src="images/hero/healing-hands.jpg" alt="Healing Journey" style="width:100%;height:100%;object-fit:cover;border-radius:42% 58% 56% 44% / 54% 46% 54% 46%;">
```

**Specifications:**
- Dimensions: 1000×1100px (vertical orientation)
- Subject: Peaceful, healing-themed imagery
- File size: < 250KB

## Folder Structure
```
images/
├── gallery/       # Facility gallery photos
├── team/          # Team member headshots
├── testimonials/  # Patient photos (with consent)
├── facility/      # Clinic/facility wide shots
├── hero/          # Hero section images
└── README.md      # This file
```

## Image Optimization Tips

1. **Always compress** images before uploading
2. **Use WebP format** when possible for better compression
3. **Provide alt text** for accessibility
4. **Consider lazy loading** for images below the fold
5. **Use srcset** for responsive images on different screen sizes

## Legal Requirements

- Obtain **written consent** for all patient testimonial photos
- Use **licensed** or original images only
- Include **model releases** for any recognizable individuals
- Follow HIPAA guidelines for any clinical imagery

## Current Placeholder Benefits

The gradient placeholders currently used offer:
- ✅ Fast load times (no HTTP requests)
- ✅ Consistent visual design
- ✅ No licensing concerns
- ✅ Fully accessible with ARIA labels
- ✅ Responsive without multiple image sizes

You can keep them as-is or gradually replace with real photos as they become available.

Place your website images in this folder.

## Recommended images to add:

| Filename              | Usage                             | Suggested Size  |
|-----------------------|-----------------------------------|-----------------|
| hero-bg.jpg           | Hero section background           | 1440 × 900 px   |
| about-clinic.jpg      | About page – clinic story         | 800 × 600 px    |
| dr-kavita.jpg         | Team – Dr. Kavita Sinha           | 400 × 400 px    |
| arun-yoga.jpg         | Team – Arun Mishra                | 400 × 400 px    |
| dr-neha.jpg           | Team – Dr. Neha Pandey            | 400 × 400 px    |
| ramesh-massage.jpg    | Team – Ramesh Kumar               | 400 × 400 px    |
| sunita-counsel.jpg    | Team – Sunita Devi                | 400 × 400 px    |
| pooja-nutrition.jpg   | Team – Pooja Agarwal              | 400 × 400 px    |
| naturopathy.jpg       | Services – Naturopathy            | 600 × 400 px    |
| yoga.jpg              | Services – Yoga & Meditation      | 600 × 400 px    |
| ayurveda.jpg          | Services – Ayurveda               | 600 × 400 px    |
| massage.jpg           | Services – Therapeutic Massage    | 600 × 400 px    |
| logo.png              | Navbar / Footer logo              | 200 × 60 px     |
| og-image.jpg          | Open Graph social preview         | 1200 × 630 px   |

## Recommended free image sources:
- https://unsplash.com (search: "yoga", "naturopathy", "wellness clinic")
- https://pexels.com
- https://pixabay.com

All images should use formats: .jpg, .webp (preferred), or .png
