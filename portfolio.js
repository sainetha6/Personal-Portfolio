// =======================================================
// 1. Blog Post Data (Hardcoded for Static Site)
// =======================================================
const blogPosts = [
    { title: "Starting with Vanilla JS: A Love Letter", summary: "Exploring the power and simplicity of native JavaScript without frameworks.", date: "2025-08-15", slug: "post-vanilla-js.html" },
    { title: "CSS Grid vs. Flexbox: When to Use Which", summary: "A clear breakdown of two essential modern CSS layout techniques.", date: "2025-07-28", slug: "post-grid-flex.html" },
    { title: "My Favorite Productivity Tools for Developers", summary: "The must-have apps and extensions that boost my daily coding flow.", date: "2025-07-01", slug: "post-tools.html" }
];

// =======================================================
// 2. Function to Render Blog List
// =======================================================
function renderBlogPosts() {
    const container = document.getElementById('blog-list-container');
    
    // Check if the container exists (only on blog.html)
    if (!container) return;

    let htmlContent = '';
    
    // Sort posts by date, newest first
    blogPosts.sort((a, b) => new Date(b.date) - new Date(a.date));

    blogPosts.forEach(post => {
        htmlContent += `
            <article class="blog-summary mb-4 pb-4">
                <h3><a href="blog_posts/${post.slug}" class="text-decoration-none">${post.title}</a></h3>
                <p class="text-muted small">${post.date}</p>
                <p>${post.summary}</p>
                <a href="blog_posts/${post.slug}" class="read-more">Read Full Post &rarr;</a>
            </article>
        `;
    });
    container.innerHTML = htmlContent;
}

// =======================================================
// 3. Contact Form Success Feedback
// =======================================================
function checkContactSuccess() {
    // Check URL for success parameter after redirection from Formspree/Getform
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('success') === 'true') {
        // Use Bootstrap alert to show feedback
        const alertHtml = `
            <div class="alert alert-success alert-dismissible fade show mt-3" role="alert">
                Thank you for your message! I'll get back to you shortly.
                <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
            </div>`;
        
        const formContainer = document.getElementById('contact-form-container'); // Need a container in contact.html
        if (formContainer) {
             formContainer.insertAdjacentHTML('afterbegin', alertHtml);
        }
        
        // Clean the URL to prevent the alert from reappearing on refresh
        history.replaceState({}, document.title, window.location.pathname);
    }
}

// =======================================================
// 4. Initializer
// =======================================================
document.addEventListener('DOMContentLoaded', () => {
    renderBlogPosts();
    checkContactSuccess();
});