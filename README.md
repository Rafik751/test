# My Static Site

A modern, lightning-fast static website built with Next.js, TypeScript, and Tailwind CSS, deployed on Cloudflare Pages.

## 🚀 Features

- **Next.js 14** - Modern React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **Static Export** - Optimized for performance
- **SEO Optimized** - Built-in SEO features
- **Mobile First** - Responsive design
- **Cloudflare Pages** - Global CDN deployment
- **GitHub Actions** - Automatic deployment

## 🛠️ Tech Stack

- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Deployment**: Cloudflare Pages
- **CI/CD**: GitHub Actions
- **Icons**: SVG icons
- **Fonts**: Inter (Google Fonts)

## 🏗️ Getting Started

### Prerequisites

- Node.js 18 or higher
- npm or yarn
- Git

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/my-static-site.git
cd my-static-site
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Building for Production

```bash
npm run build
```

This creates a static export in the `out` directory, ready for deployment.

## 📁 Project Structure

```
my-static-site/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── globals.css        # Global styles
│   │   ├── layout.tsx         # Root layout
│   │   ├── page.tsx           # Home page
│   │   ├── about/
│   │   │   └── page.tsx       # About page
│   │   └── contact/
│   │       └── page.tsx       # Contact page
│   └── components/            # React components
│       ├── Navigation.tsx     # Site navigation
│       ├── Hero.tsx           # Hero section
│       ├── Features.tsx       # Features section
│       ├── About.tsx          # About section
│       ├── Contact.tsx        # Contact section
│       └── Footer.tsx         # Site footer
├── .github/
│   └── workflows/
│       └── deploy.yml         # GitHub Actions workflow
├── public/                    # Static assets
├── tailwind.config.js         # Tailwind configuration
├── next.config.js             # Next.js configuration
└── package.json               # Dependencies
```

## 🚀 Deployment

### Cloudflare Pages

1. Fork this repository to your GitHub account
2. Connect your GitHub repository to Cloudflare Pages
3. Set the build settings:
   - Build command: `npm run build`
   - Build output directory: `out`
   - Node version: `18`
4. Add the following secrets to your GitHub repository:
   - `CLOUDFLARE_API_TOKEN`: Your Cloudflare API token
   - `CLOUDFLARE_ACCOUNT_ID`: Your Cloudflare account ID
   - `CLOUDFLARE_PROJECT_NAME`: Your project name in Cloudflare Pages

### Manual Deployment

1. Build the project:
```bash
npm run build
```

2. Upload the `out` directory to your hosting provider.

## 🎨 Customization

### Styling
- Edit `tailwind.config.js` for theme customization
- Modify `src/app/globals.css` for global styles
- Update component styles in individual component files

### Content
- Update `src/app/layout.tsx` for site metadata
- Modify page content in respective page files
- Replace placeholder text with your content

### Configuration
- Update `next.config.js` for Next.js settings
- Modify `.github/workflows/deploy.yml` for deployment configuration

## 📖 Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Cloudflare Pages Documentation](https://pages.cloudflare.com)
- [GitHub Actions Documentation](https://docs.github.com/en/actions)

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👤 Author

**Your Name**
- GitHub: [@yourusername](https://github.com/yourusername)
- Email: contact@example.com

## 🙏 Acknowledgments

- [Next.js team](https://nextjs.org) for the amazing framework
- [Tailwind CSS](https://tailwindcss.com) for the utility-first CSS framework
- [Cloudflare](https://cloudflare.com) for the excellent hosting platform