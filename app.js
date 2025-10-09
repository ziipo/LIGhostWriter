// Configuration
const API_ENDPOINT = 'https://vercel-backend-bmvjo3t6f-kans-projects-d62f37a9.vercel.app'; // Replace with your Vercel API endpoint

// DOM Elements
const inputSection = document.getElementById('input-section');
const resultSection = document.getElementById('result-section');
const errorSection = document.getElementById('error-section');

const urlInput = document.getElementById('url-input');
const audienceInput = document.getElementById('audience-input');
const generateBtn = document.getElementById('generate-btn');
const btnText = document.querySelector('.btn-text');
const spinner = document.querySelector('.spinner');

const postOutput = document.getElementById('post-output');
const copyBtn = document.getElementById('copy-btn');
const shareBtn = document.getElementById('share-btn');
const newPostBtn = document.getElementById('new-post-btn');

const errorMessage = document.getElementById('error-message');
const retryBtn = document.getElementById('retry-btn');

// Store the original URL for sharing
let originalUrl = '';

// Event Listeners
generateBtn.addEventListener('click', handleGenerate);
copyBtn.addEventListener('click', handleCopy);
shareBtn.addEventListener('click', handleShare);
newPostBtn.addEventListener('click', resetForm);
retryBtn.addEventListener('click', resetForm);

// Allow Enter key in URL input to submit
urlInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        handleGenerate();
    }
});

// Main Functions
async function handleGenerate() {
    const url = urlInput.value.trim();
    const audience = audienceInput.value.trim();

    // Validation
    if (!url || !audience) {
        showError('Please fill in both the URL and audience description.');
        return;
    }

    if (!isValidUrl(url)) {
        showError('Please enter a valid URL.');
        return;
    }

    originalUrl = url;

    // Show loading state
    setLoadingState(true);
    hideError();

    try {
        const response = await fetch(API_ENDPOINT, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                url: url,
                audience: audience,
            }),
        });

        if (!response.ok) {
            throw new Error(`API request failed with status ${response.status}`);
        }

        const data = await response.json();

        if (!data.post) {
            throw new Error('No post content received from API');
        }

        showResult(data.post);
    } catch (error) {
        console.error('Error generating post:', error);
        showError(
            'Failed to generate your LinkedIn post. Please check your connection and try again.'
        );
    } finally {
        setLoadingState(false);
    }
}

async function handleCopy() {
    const text = postOutput.value;

    try {
        await navigator.clipboard.writeText(text);

        // Visual feedback
        const originalText = copyBtn.textContent;
        copyBtn.textContent = '✓ Copied!';
        copyBtn.style.background = '#4caf50';
        copyBtn.style.color = 'white';
        copyBtn.style.borderColor = '#4caf50';

        setTimeout(() => {
            copyBtn.textContent = originalText;
            copyBtn.style.background = '';
            copyBtn.style.color = '';
            copyBtn.style.borderColor = '';
        }, 2000);
    } catch (error) {
        console.error('Failed to copy:', error);
        showError('Failed to copy to clipboard. Please try selecting and copying manually.');
    }
}

function handleShare() {
    // LinkedIn share URL format: https://www.linkedin.com/sharing/share-offsite/?url=YOUR_URL
    const linkedInShareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(originalUrl)}`;

    window.open(linkedInShareUrl, '_blank', 'width=600,height=600');
}

function resetForm() {
    urlInput.value = '';
    audienceInput.value = '';
    postOutput.value = '';
    originalUrl = '';

    inputSection.style.display = 'block';
    resultSection.style.display = 'none';
    errorSection.style.display = 'none';

    urlInput.focus();
}

// Helper Functions
function isValidUrl(string) {
    try {
        const url = new URL(string);
        return url.protocol === 'http:' || url.protocol === 'https:';
    } catch (_) {
        return false;
    }
}

function setLoadingState(isLoading) {
    generateBtn.disabled = isLoading;

    if (isLoading) {
        btnText.style.display = 'none';
        spinner.style.display = 'inline-block';
    } else {
        btnText.style.display = 'inline';
        spinner.style.display = 'none';
    }
}

function showResult(post) {
    postOutput.value = post;
    inputSection.style.display = 'none';
    resultSection.style.display = 'block';
    errorSection.style.display = 'none';
}

function showError(message) {
    errorMessage.textContent = message;
    errorSection.style.display = 'block';
    inputSection.style.display = 'none';
    resultSection.style.display = 'none';
}

function hideError() {
    errorSection.style.display = 'none';
}

// Initialize
urlInput.focus();
