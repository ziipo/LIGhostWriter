// Configuration
const API_ENDPOINT = 'https://vercel-backend-hazel-one.vercel.app/api/generate-post';

// DOM Elements
const inputSection = document.getElementById('input-section');
const resultSection = document.getElementById('result-section');
const errorSection = document.getElementById('error-section');

const urlInput = document.getElementById('url-input');
const audienceInput = document.getElementById('audience-input');
const layItOnThickCheckbox = document.getElementById('lay-it-on-thick');
const generateBtn = document.getElementById('generate-btn');
const btnText = document.querySelector('.btn-text');
const spinner = document.querySelector('.spinner');

const postOutput = document.getElementById('post-output');
const copyBtn = document.getElementById('copy-btn');
const shareBtn = document.getElementById('share-btn');
const newPostBtn = document.getElementById('new-post-btn');

const errorMessage = document.getElementById('error-message');
const retryBtn = document.getElementById('retry-btn');

const toggleSuggestionsBtn = document.getElementById('toggle-suggestions');
const suggestionsContent = document.getElementById('suggestions-content');
const suggestionsList = document.getElementById('suggestions-list');

const inputHeaderToggle = document.getElementById('input-header-toggle');
const inputContent = document.getElementById('input-content');

// Store the original URL for sharing
let originalUrl = '';

// localStorage keys
const AUDIENCE_STORAGE_KEY = 'lighostwriter_audience';
const LAY_IT_ON_THICK_KEY = 'lighostwriter_layitonthick';

// Event Listeners
generateBtn.addEventListener('click', handleGenerate);
copyBtn.addEventListener('click', handleCopy);
shareBtn.addEventListener('click', handleShare);
newPostBtn.addEventListener('click', resetForm);
retryBtn.addEventListener('click', resetForm);
toggleSuggestionsBtn.addEventListener('click', toggleSuggestions);
inputHeaderToggle.addEventListener('click', toggleInputSection);

// Save audience to localStorage when user types (debounced)
let audienceSaveTimeout;
audienceInput.addEventListener('input', () => {
    clearTimeout(audienceSaveTimeout);
    audienceSaveTimeout = setTimeout(() => {
        saveAudience(audienceInput.value);
    }, 500); // Wait 500ms after user stops typing
});

// Save checkbox state to localStorage when changed
layItOnThickCheckbox.addEventListener('change', () => {
    saveLayItOnThick(layItOnThickCheckbox.checked);
});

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
    const layItOnThick = layItOnThickCheckbox.checked;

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
                layItOnThick: layItOnThick,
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

    // Re-enable inputs and expand input content
    urlInput.disabled = false;
    audienceInput.disabled = false;
    layItOnThickCheckbox.disabled = false;
    generateBtn.style.display = '';
    inputContent.style.display = 'block';
    const arrow = inputHeaderToggle.querySelector('.collapse-arrow');
    arrow.textContent = '▼';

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

    // Keep input section visible but disable inputs and collapse it
    urlInput.disabled = true;
    audienceInput.disabled = true;
    layItOnThickCheckbox.disabled = true;
    generateBtn.style.display = 'none';

    // Collapse the input content
    inputContent.style.display = 'none';
    const arrow = inputHeaderToggle.querySelector('.collapse-arrow');
    arrow.textContent = '▶';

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

// localStorage Functions
function saveAudience(audience) {
    try {
        localStorage.setItem(AUDIENCE_STORAGE_KEY, audience);
    } catch (error) {
        console.error('Failed to save audience to localStorage:', error);
    }
}

function loadAudience() {
    try {
        const savedAudience = localStorage.getItem(AUDIENCE_STORAGE_KEY);
        if (savedAudience) {
            audienceInput.value = savedAudience;
        }
    } catch (error) {
        console.error('Failed to load audience from localStorage:', error);
    }
}

function saveLayItOnThick(checked) {
    try {
        localStorage.setItem(LAY_IT_ON_THICK_KEY, checked.toString());
    } catch (error) {
        console.error('Failed to save checkbox state to localStorage:', error);
    }
}

function loadLayItOnThick() {
    try {
        const savedState = localStorage.getItem(LAY_IT_ON_THICK_KEY);
        if (savedState !== null) {
            layItOnThickCheckbox.checked = savedState === 'true';
        }
    } catch (error) {
        console.error('Failed to load checkbox state from localStorage:', error);
    }
}

// Input Section Toggle
function toggleInputSection() {
    const isVisible = inputContent.style.display !== 'none';
    const arrow = inputHeaderToggle.querySelector('.collapse-arrow');

    if (isVisible) {
        inputContent.style.display = 'none';
        arrow.textContent = '▶';
    } else {
        inputContent.style.display = 'block';
        arrow.textContent = '▼';
    }
}

// Suggested URLs Functions
function toggleSuggestions() {
    const isVisible = suggestionsContent.style.display === 'block';

    if (isVisible) {
        suggestionsContent.style.display = 'none';
        toggleSuggestionsBtn.textContent = 'or try one of these stories trending on Hacker News ▼';
    } else {
        suggestionsContent.style.display = 'block';
        toggleSuggestionsBtn.textContent = 'or try one of these stories trending on Hacker News ▲';
    }
}

async function loadHackerNewsStories() {
    try {
        // Fetch top stories IDs
        const topStoriesResponse = await fetch('https://hacker-news.firebaseio.com/v0/topstories.json');
        const topStoryIds = await topStoriesResponse.json();

        // Get the top 3 story IDs
        const top3Ids = topStoryIds.slice(0, 3);

        // Fetch details for each story
        const storyPromises = top3Ids.map(id =>
            fetch(`https://hacker-news.firebaseio.com/v0/item/${id}.json`).then(res => res.json())
        );

        const stories = await Promise.all(storyPromises);

        // Display stories
        displaySuggestions(stories);
    } catch (error) {
        console.error('Failed to load HackerNews stories:', error);
        suggestionsList.innerHTML = '<div class="suggestions-error">Failed to load stories. Please try again later.</div>';
    }
}

function displaySuggestions(stories) {
    suggestionsList.innerHTML = stories
        .filter(story => story && story.url) // Filter out stories without URLs
        .map(story => `
            <a href="#" class="suggestion-item" data-url="${escapeHtml(story.url)}">
                ${escapeHtml(story.title)}
            </a>
        `)
        .join('');

    // Add click handlers to suggestion items
    document.querySelectorAll('.suggestion-item').forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const url = item.getAttribute('data-url');
            urlInput.value = url;
            suggestionsContent.style.display = 'none';
            toggleSuggestionsBtn.textContent = 'or try one of these stories trending on Hacker News ▼';
            urlInput.focus();
        });
    });
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Initialize
loadAudience(); // Load saved audience on page load
loadLayItOnThick(); // Load saved checkbox state
loadHackerNewsStories(); // Load suggested URLs
urlInput.focus();
