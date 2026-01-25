# PaskiDev Personal Website

A modern, responsive personal website built with React, Vite, Tailwind CSS, Radix UI components, and MDX for blog articles. This website showcases a clean, professional design with a focus on performance and user experience.

![Website Preview](https://via.placeholder.com/800x400/2563eb/ffffff?text=PaskiDev+Website+Preview)

## 🚀 Features

- **Modern Tech Stack**: React 19, Vite, Tailwind CSS, and Radix UI
- **MDX Blog System**: Write articles in MDX with React components
- **Responsive Design**: Mobile-first responsive design
- **Fast Performance**: Optimized with Vite's lightning-fast HMR
- **Accessible UI**: Built with Radix UI primitives for accessibility
- **Clean Architecture**: Well-organized component structure
- **SEO Ready**: Structured for search engine optimization

## 🛠️ Tech Stack

- **Frontend Framework**: React 19
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI
- **Content**: MDX (Markdown + JSX)
- **Routing**: React Router
- **Development**: ESLint, PostCSS

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone https://gitlab.com/paskidev/paskidev-website.git
   cd paskidev-website
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` to see the website

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Header.jsx      # Navigation header
│   ├── Footer.jsx      # Site footer
│   ├── Layout.jsx      # Main layout wrapper
│   └── MDXComponents.jsx # Custom MDX components
├── pages/              # Page components
│   ├── Home.jsx        # Homepage
│   ├── About.jsx       # About page
│   ├── Articles.jsx    # Articles listing
│   └── Article.jsx     # Individual article page
├── articles/           # MDX blog posts
│   ├── building-modern-react-applications.mdx
│   └── power-of-mdx-technical-writing.mdx
├── utils/              # Utility functions
│   └── articleLoader.js # Article management utilities
├── App.jsx             # Main app component
├── main.jsx           # App entry point
└── index.css          # Global styles with Tailwind
```

## ✨ Customization

### Adding New Articles

1. Create a new `.mdx` file in `src/articles/`
2. Add article metadata to `src/utils/articleLoader.js`
3. The article will automatically appear in the articles list

### Styling

The website uses Tailwind CSS for styling. Key customization points:

- **Colors**: Update the color scheme in `tailwind.config.js`
- **Typography**: Modify typography settings in the Tailwind config
- **Components**: Customize component styles in individual component files

### Content

- **Personal Info**: Update `src/pages/Home.jsx` and `src/pages/About.jsx`
- **Navigation**: Modify `src/components/Header.jsx`
- **Footer Links**: Update `src/components/Footer.jsx`

## 📝 Writing Articles

Articles are written in MDX format, allowing you to use React components within Markdown:

```mdx
# My Article Title

This is regular Markdown content.

<CustomComponent prop="value">
  This is a React component in MDX!
</CustomComponent>

## Code Examples

```javascript
const example = "You can use code blocks normally";
```

Regular Markdown features like **bold text** and *italics* work as expected.
```

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

The built files will be in the `dist/` directory, ready for deployment to any static hosting service.

### Deployment Options

- **Netlify**: Connect your Git repository for automatic deployments
- **Vercel**: Deploy with zero configuration
- **GitHub Pages**: Use GitHub Actions for automated deployment
- **Any Static Host**: Upload the `dist/` folder contents

## 🎨 Design Philosophy

This website follows modern web design principles:

- **Mobile-First**: Responsive design starting from mobile screens
- **Accessible**: Built with accessibility in mind using Radix UI
- **Fast Loading**: Optimized for performance with Vite
- **Clean Code**: Well-organized and maintainable codebase
- **SEO Friendly**: Structured for search engine optimization

## 🤝 Contributing

This is a personal website, but if you find bugs or have suggestions:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**PaskiDev** - [GitHub](https://github.com) | [LinkedIn](https://linkedin.com) | [Twitter](https://twitter.com)

## 🙏 Acknowledgments

- [Vite](https://vitejs.dev/) for the amazing build tool
- [Tailwind CSS](https://tailwindcss.com/) for utility-first CSS
- [Radix UI](https://radix-ui.com/) for accessible components
- [MDX](https://mdxjs.com/) for content with components

---

Built with ❤️ using React, Vite, and modern web technologies.
