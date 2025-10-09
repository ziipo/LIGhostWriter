<div align="center">
  <img src="GhostWriter.svg" alt="Ghost Writer Logo" width="150">

  # LinkedIn Ghost Writer

  *A simple single-page application that generates engaging LinkedIn posts from any URL using AI.*

  [![Live Demo](https://img.shields.io/badge/demo-live-blue)](https://ziipo.github.io/LIGhostWriter/)
  [![Made with AI](https://img.shields.io/badge/powered%20by-Perplexity%20AI-orange)](https://www.perplexity.ai/)
</div>

---

## ✨ Features

- 📎 **Paste any URL** you want to share on LinkedIn
- 👥 **Describe your target audience** for tailored content
- 🤖 **AI-powered post generation** using Perplexity AI
- 📋 **One-click copy** to clipboard
- 🔗 **Direct LinkedIn sharing** with your original URL
- 🚦 **Rate limiting** (20 posts/day) to control costs
- 🎨 **Beautiful, responsive design**

## 🚀 Quick Start

Visit the live demo at **[ziipo.github.io/LIGhostWriter](https://ziipo.github.io/LIGhostWriter/)**

1. Paste any article or blog post URL
2. Describe your LinkedIn audience
3. Click "Write My Post"
4. Copy and share to LinkedIn!

## 🛠️ Tech Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Hosting**: GitHub Pages
- **Backend**: Vercel Serverless Functions
- **AI**: Perplexity AI API
- **Rate Limiting**: Vercel KV (optional)

## 📂 Project Structure

```
LIGhostWriter/
├── index.html          # Main page
├── styles.css          # Styling & animations
├── app.js             # Frontend logic
├── GhostWriter.svg    # Logo
└── VercelBackend/     # Backend (not in public repo)
    ├── api/
    │   └── generate-post.js
    ├── lib/
    │   ├── perplexity.js
    │   ├── rateLimit.js
    │   └── logger.js
    └── vercel.json
```

## 💻 Local Development

See the [VercelBackend README](VercelBackend/README.md) for full setup instructions.

## 📸 Screenshots

<div align="center">
  <img src="GhostWriter.svg" alt="Ghost Writer in action" width="100">

  *The friendly ghost helping you write better LinkedIn posts!*
</div>

## 🤝 Contributing

Feel free to open issues or submit pull requests!

## 📄 License

MIT

---

<div align="center">
  Made with ❤️ using Perplexity AI

  <img src="GhostWriter.svg" alt="Ghost Writer" width="60">
</div>
