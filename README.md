# Yogendran N — AI Engineering & Cloud Automation Portfolio

Personal engineering portfolio for **Yogendran N**, Project Engineer at Wipro (Client: HP), showcasing practical multi-agent AI systems, Multi-RAG architectures, backend API engineering, and Microsoft Azure deployments.

## Tech Stack

- **Framework:** React 19 + TypeScript + Vite
- **Styling:** Tailwind CSS v4
- **Motion:** Motion (`motion/react`)
- **Icons:** Lucide React
- **Architecture Diagrams:** Custom inline SVG diagrams

## Project Structure

```text
public/
  favicon.svg
  assets/aistudio/YOGENDRAN_RESUME_ab777e29.pdf
src/
  components/
    Navbar.tsx
    Hero.tsx
    AboutSection.tsx
    SkillsSection.tsx
    ArchitectureDiagram.tsx
    ProjectsSection.tsx
    ProjectCaseStudyModal.tsx
    EngineeringApproachSection.tsx
    ExperienceSection.tsx
    CertificationsEducationSection.tsx
    ContactSection.tsx
    Footer.tsx
  data/
    portfolio.ts
  utils/
    portfolioLogic.ts
    portfolioLogic.test.ts
  App.tsx
  index.css
  main.tsx
```

## Customization

### Replace Profile Portrait
1. Place your portrait image in `public/profile.jpg` (recommended 4:5 or 1:1 high-resolution photo).
2. Open `src/data/portfolio.ts` and update `PROFILE.profileImageUrl` from `null` to `'/profile.jpg'`.

### Configure Contact Form Delivery
By default, the contact form validates all fields locally and clearly informs visitors that no automated email delivery service is configured, providing direct `mailto:` and copy-message actions.

To enable direct web form delivery:
1. Create a form endpoint using a service such as [Formspree](https://formspree.io/) or your own serverless webhook.
2. Copy `.env.example` to `.env` and set:
   ```env
   VITE_CONTACT_FORM_ENDPOINT="https://formspree.io/f/your-form-id"
   ```
3. Never commit API keys or secrets to version control.

## Local Development

```bash
# Install dependencies
npm install

# Start local development server on http://localhost:3000
npm run dev
```

## Testing & Verification

```bash
# Run unit tests for validation, filtering, and data integrity
npx tsx --test src/utils/portfolioLogic.test.ts

# Type-check with TypeScript
npm run lint

# Build for production
npm run build

# Preview production build locally
npm run preview
```

## Deploying to Vercel

1. Push this repository to GitHub (`github.com/yogetrx`).
2. Import the repository in [Vercel](https://vercel.com/new).
3. Vercel automatically detects Vite using `vercel.json`:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. *(Optional)* Add `VITE_CONTACT_FORM_ENDPOINT` under **Project Settings → Environment Variables** if you want direct contact form delivery.
5. Click **Deploy**.
