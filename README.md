# LinkedIn Ghost Writer

A simple single-page application that generates engaging LinkedIn posts from any URL using AI.

## Features

- Paste any URL you want to share on LinkedIn
- Describe your target audience
- AI generates a professional LinkedIn post
- Copy the post to clipboard
- Share directly to LinkedIn with one click

## Setup

### Frontend (GitHub Pages)

1. Clone this repository
2. Update the `API_ENDPOINT` in `app.js` with your Vercel backend URL
3. Push to GitHub
4. Enable GitHub Pages in repository settings (Settings → Pages → Source: main branch)

### Backend (Vercel)

You'll need to create a Vercel serverless function that:

1. Accepts POST requests with `{ url: string, audience: string }`
2. Calls your LLM to generate a LinkedIn post
3. Returns `{ post: string }`

Example Vercel API endpoint structure:
```javascript
// api/generate-post.js
export default async function handler(req, res) {
    const { url, audience } = req.body;

    // Call your LLM here
    const post = await generateLinkedInPost(url, audience);

    res.status(200).json({ post });
}
```

## Usage

1. Visit your GitHub Pages URL
2. Paste the URL you want to share
3. Describe your target audience
4. Click "Write My Post"
5. Copy the generated post and share to LinkedIn

## Technologies

- HTML5
- CSS3 (with gradient design)
- Vanilla JavaScript
- GitHub Pages for hosting
- Vercel for backend API

## License

MIT
