# DAC Corporation - Bilingual Support (EN/ID)

## Current State
Website is fully built in Bahasa Indonesia only. All text is hardcoded in Indonesian across Navbar, HeroSection, ServicesSection, AboutSection, WhyChooseSection, ContactSection, Footer, and TestimonialsSection.

## Requested Changes (Diff)

### Add
- `LanguageContext` provider (React context) with language state and toggle function
- Default language: English (EN)
- Second language: Bahasa Indonesia (ID)
- Flag dropdown component in Navbar: shows current language flag + name, opens dropdown to switch
  - English: flag emoji 🇬🇧, label "English"
  - Bahasa Indonesia: flag emoji 🇮🇩, label "Bahasa"
- Full English translations for all text content in all components
- `useLanguage` hook to access language context in any component

### Modify
- `App.tsx`: wrap everything in `LanguageProvider`
- `Navbar.tsx`: add flag dropdown selector; translate nav links and CTA button
- `HeroSection.tsx`: translate all text (heading, subheading, buttons, stats)
- `ServicesSection.tsx`: translate section header and fallback service descriptions
- `AboutSection.tsx`: translate all text (bio, credentials, button labels)
- `WhyChooseSection.tsx`: translate all text (features titles, subtitles, descriptions)
- `ContactSection.tsx`: translate all form labels, placeholders, headings, contact info labels, operating hours
- `Footer.tsx`: translate all section headers and link labels
- `TestimonialsSection.tsx`: translate section heading and any static text

### Remove
- Nothing removed

## Implementation Plan
1. Create `src/frontend/src/contexts/LanguageContext.tsx` with EN/ID content objects and React context
2. Create `src/frontend/src/hooks/useLanguage.ts` convenience hook
3. Update `App.tsx` to wrap with LanguageProvider
4. Update Navbar with flag dropdown and translated nav links/CTA
5. Update each section component to use `useLanguage()` and render translated content
6. Validate build
