document.addEventListener('DOMContentLoaded', () => {
    // Icons are initialized by the script tag in HTML, but we can re-run if needed
    // lucide.createIcons();

    const loginForm = document.getElementById('login-form');
    const loginView = document.getElementById('login-view');
    const dashboardView = document.getElementById('dashboard-view');
    const logoutBtn = document.getElementById('logout-btn');
    const navItems = document.querySelectorAll('.nav-item');

    // Mobile Elements
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const sidebar = document.querySelector('.sidebar');

    // Create Overlay
    const overlay = document.createElement('div');
    overlay.className = 'sidebar-overlay';
    document.body.appendChild(overlay);

    // --- Bookmarks Logic ---
    function getBookmarks() {
        const bookmarks = localStorage.getItem('studyPortalBookmarks');
        return bookmarks ? JSON.parse(bookmarks) : [];
    }

    function toggleBookmark(title) {
        let bookmarks = getBookmarks();
        if (bookmarks.includes(title)) {
            bookmarks = bookmarks.filter(t => t !== title);
        } else {
            bookmarks.push(title);
        }
        localStorage.setItem('studyPortalBookmarks', JSON.stringify(bookmarks));

        // Re-render if currently viewing bookmarks to update list immediately
        const activeNav = document.querySelector('.nav-item.active');
        if (activeNav && activeNav.getAttribute('data-filter') === 'Bookmarks') {
            renderResources('Bookmarks');
        } else {
            // Just update buttons in current view
            updateBookmarkButtons();
        }
    }

    function updateBookmarkButtons() {
        const bookmarks = getBookmarks();
        document.querySelectorAll('.btn-bookmark').forEach(btn => {
            const title = btn.getAttribute('data-title');
            if (bookmarks.includes(title)) {
                btn.classList.add('active');
                btn.innerHTML = '<i data-lucide="bookmark" class="fill-current"></i>';
            } else {
                btn.classList.remove('active');
                btn.innerHTML = '<i data-lucide="bookmark"></i>';
            }
        });
        if (window.lucide) window.lucide.createIcons();
    }

    // --- Mobile Menu ---
    function toggleMobileMenu() {
        sidebar.classList.toggle('mobile-active');
        overlay.classList.toggle('active');
    }

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', toggleMobileMenu);
    }

    overlay.addEventListener('click', toggleMobileMenu);

    // Close sidebar on nav click (mobile)
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            if (window.innerWidth <= 768) {
                toggleMobileMenu();
            }
        });
    });

    // --- View Toggling ---
    const showSignupBtn = document.getElementById('show-signup');
    const showLoginBtn = document.getElementById('show-login');
    const signupView = document.getElementById('signup-view');
    const signupForm = document.getElementById('signup-form');

    function switchView(fromView, toView) {
        fromView.classList.add('hidden');
        fromView.classList.remove('active');
        toView.classList.remove('hidden');
        // Trigger reflow
        void toView.offsetWidth;
        toView.classList.add('active');
    }

    if (showSignupBtn) {
        showSignupBtn.addEventListener('click', (e) => {
            e.preventDefault();
            switchView(loginView, signupView);
        });
    }

    if (showLoginBtn) {
        showLoginBtn.addEventListener('click', (e) => {
            e.preventDefault();
            switchView(signupView, loginView);
        });
    }

    // --- Signup Flow ---
    if (signupForm) {
        signupForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const username = signupForm.querySelector('input[type="text"]').value;
            const password = signupForm.querySelector('input[type="password"]').value;
            const submitBtn = signupForm.querySelector('button[type="submit"]');

            const originalBtnText = submitBtn.innerHTML;
            submitBtn.innerHTML = 'Registering...';
            submitBtn.disabled = true;

            console.log('Attempting signup for:', username);

            try {
                const response = await fetch('http://localhost:3000/api/signup', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ username, password })
                });

                console.log('Signup response status:', response.status);
                const data = await response.json();
                console.log('Signup response data:', data);

                if (data.success) {
                    alert('Registration Successful! Please login.');
                    signupForm.reset();
                    switchView(signupView, loginView);
                } else {
                    alert('Registration Failed: ' + data.message);
                }
            } catch (error) {
                console.error('Signup Error:', error);
                alert('Connection Error: ' + error.message);
            } finally {
                submitBtn.innerHTML = originalBtnText;
                submitBtn.disabled = false;
            }
        });
    }

    // --- Login Flow (Backend Auth with Fallback) ---
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const username = loginForm.querySelector('input[type="text"]').value;
        const password = loginForm.querySelector('input[type="password"]').value;
        const submitBtn = loginForm.querySelector('button[type="submit"]');

        // Loading state
        const originalBtnText = submitBtn.innerHTML;
        submitBtn.innerHTML = 'Verifying...';
        submitBtn.disabled = true;

        // --- Helper: Check LocalStorage ---
        function checkUserLocally(u, p) {
            const users = JSON.parse(localStorage.getItem('studyPortalUsers') || '[]');
            const user = users.find(user => user.username === u && user.password === p);
            return user ? { success: true, user: { username: user.username, role: 'Student (Offline)' } } : null;
        }

        // --- Helper: Handle Success ---
        function handleLoginSuccess(user) {
            // Success Animation
            const loginCard = document.querySelector('.login-card');
            loginCard.style.transform = 'scale(0.9) translateY(20px)';
            loginCard.style.opacity = '0';

            setTimeout(() => {
                loginView.classList.add('hidden');
                loginView.classList.remove('active');

                dashboardView.classList.remove('hidden');
                // Trigger reflow
                void dashboardView.offsetWidth;
                dashboardView.classList.add('active');

                // Update User Profile
                const profileName = document.querySelector('.user-info .name');
                const profileAvatar = document.querySelector('.avatar');

                if (profileName) profileName.textContent = user.username;
                if (profileAvatar) profileAvatar.textContent = user.username.substring(0, 2).toUpperCase();

                // Render Resources
                renderResources();

                // Animate dashboard elements in
                animateDashboardEntry();
            }, 400);
        }

        try {
            // Try connecting to backend first
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 2000); // 2s timeout

            const response = await fetch('http://localhost:3000/api/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password }),
                signal: controller.signal
            });
            clearTimeout(timeoutId);

            const data = await response.json();

            if (data.success) {
                handleLoginSuccess(data.user);
            } else {
                throw new Error(data.message || 'Invalid credentials');
            }
        } catch (error) {
            console.warn('Backend unreachable or error, trying LocalStorage:', error);

            // Fallback to LocalStorage
            const localResult = checkUserLocally(username, password);

            if (localResult && localResult.success) {
                console.log('Logged in via LocalStorage');
                handleLoginSuccess(localResult.user);
            } else {
                // Error Animation
                const loginCard = document.querySelector('.login-card');
                loginCard.classList.add('shake');
                setTimeout(() => loginCard.classList.remove('shake'), 500);

                // Reset button
                submitBtn.innerHTML = originalBtnText;
                submitBtn.disabled = false;

                let msg = 'Access Denied';
                if (error.name !== 'AbortError' && error.message !== 'Failed to fetch') {
                    msg += ': ' + error.message;
                } else {
                    msg += ': Invalid credentials (and Server Offline)';
                }
                alert(msg);
            }
        }
    });

    // --- Render Resources ---
    function renderResources(filterType = 'all') {
        const container = document.getElementById('resource-container');
        if (!container || !window.resources) return;

        // Reset layout (fix for coming back from Profile view)
        container.innerHTML = ''; // Clear existing
        container.classList.add('resource-grid');
        container.style.display = 'grid';

        const filteredResources = filterType === 'all'
            ? window.resources
            : window.resources.filter(res => {
                if (filterType === 'Roadmap') return res.type === 'Roadmap' || res.category === 'Roadmaps';
                if (filterType === 'Freshers') return res.category === 'Freshers';
                if (filterType === 'Bookmarks') return getBookmarks().includes(res.title);
                return res.category === filterType || res.type === filterType;
            });

        if (filteredResources.length === 0) {
            container.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: var(--text-muted);">No resources found.</p>';
            return;
        }

        filteredResources.forEach((res, index) => {
            const card = document.createElement('div');
            card.className = 'resource-card glass-panel';
            card.style.opacity = '0'; // Start hidden for animation
            card.style.transform = 'translateY(20px)';

            card.innerHTML = `
                <div class="card-icon-wrapper ${res.gradient}">
                    <i data-lucide="${res.icon}"></i>
                </div>
                <div class="card-content">
                    <h3>${res.title}</h3>
                    <p>${res.description}</p>
                    <div class="card-meta">
                        <span class="badge">${res.type}</span>
                        <span class="source">${res.category}</span>
                    </div>
                </div>
                <button class="btn-bookmark" data-title="${res.title}">
                    <i data-lucide="bookmark"></i>
                </button>
                <div class="card-actions">
                    <a href="${res.link}" target="_blank" class="btn-card">
                        ${res.type === 'PDF' ? 'Download' : 'Open Link'}
                    </a>
                    ${res.youtube ? `
                    <a href="${res.youtube}" target="_blank" class="btn-video">
                        Watch Video
                    </a>` : ''}
                </div>
            `;

            container.appendChild(card);

            // Trigger Animation
            setTimeout(() => {
                card.style.transition = 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, 50 + (index * 50)); // Staggered delay
        });

        // Re-initialize icons for new elements
        if (window.lucide) {
            window.lucide.createIcons();
        }

        // Update bookmark buttons state
        updateBookmarkButtons();

        // Attach event listeners to new bookmark buttons
        document.querySelectorAll('.btn-bookmark').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation(); // Prevent card click if any
                const title = btn.getAttribute('data-title');
                toggleBookmark(title);
            });
        });
    }

    // --- Logout Flow ---
    logoutBtn.addEventListener('click', () => {
        dashboardView.classList.add('hidden');
        dashboardView.classList.remove('active');

        loginView.classList.remove('hidden');
        loginView.classList.add('active');

        // Reset login card animation
        const loginCard = document.querySelector('.login-card');
        loginCard.style.transform = '';
        loginCard.style.opacity = '';

        // Reset form
        loginForm.reset();
    });

    // --- Navigation Interaction & Filtering ---
    // --- Navigation Interaction & Filtering ---
    // Select both sidebar and bottom nav items
    const allNavItems = document.querySelectorAll('.nav-item, .bottom-nav-item');

    allNavItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();

            // Remove active class from all
            allNavItems.forEach(nav => nav.classList.remove('active'));

            // Add active class to clicked item AND its counterpart (e.g. if clicked bottom nav 'Home', activate sidebar 'Home' too)
            const filter = item.getAttribute('data-filter') || item.innerText.trim();

            allNavItems.forEach(nav => {
                const navFilter = nav.getAttribute('data-filter') || nav.innerText.trim();
                if (navFilter === filter) {
                    nav.classList.add('active');
                }
            });

            // Handle "Bookmarks" specifically
            if (item.querySelector('span').innerText === 'Bookmarks' || item.querySelector('span').innerText === 'Saved') {
                renderResources('Bookmarks');
                const headerTitle = document.querySelector('.header-title h1');
                if (headerTitle) headerTitle.textContent = 'My Bookmarks';
                return;
            }

            // Handle "Profile" specifically
            if (item.querySelector('span').innerText === 'Profile') {
                renderProfileView();
                const headerTitle = document.querySelector('.header-title h1');
                if (headerTitle) headerTitle.textContent = 'My Progress';
                return;
            }

            if (filter) {
                renderResources(filter);

                // Update Header Title based on filter
                const headerTitle = document.querySelector('.header-title h1');
                if (headerTitle) {
                    if (filter === 'all') headerTitle.textContent = 'All Resources';
                    else if (filter === 'Roadmap') headerTitle.textContent = 'Learning Roadmaps';
                    else if (filter === 'Freshers') headerTitle.textContent = 'Freshers Prep';
                    else headerTitle.textContent = filter;
                }
            }
        });
    });

    // --- Profile Progress Logic ---
    function getProgress() {
        const progress = localStorage.getItem('studyPortalProgress');
        return progress ? JSON.parse(progress) : [];
    }

    function toggleProgress(title) {
        let progress = getProgress();
        if (progress.includes(title)) {
            progress = progress.filter(t => t !== title);
        } else {
            progress.push(title);
        }
        localStorage.setItem('studyPortalProgress', JSON.stringify(progress));
        renderProfileView(); // Re-render to update stats
    }

    function renderProfileView() {
        const container = document.getElementById('resource-container');
        if (!container || !window.resources) return;

        container.innerHTML = ''; // Clear existing
        container.classList.remove('resource-grid'); // Remove grid layout for list view
        container.style.display = 'block';

        const progress = getProgress();
        const total = window.resources.length;
        const completed = progress.length;
        const percentage = Math.round((completed / total) * 100);

        // Render Header Stats
        const statsHTML = `
            <div class="profile-header">
                <div class="progress-stats">
                    <h3>Your Learning Journey</h3>
                    <span>${completed} / ${total} Completed (${percentage}%)</span>
                </div>
                <div class="progress-bar-container">
                    <div class="progress-bar-fill" style="width: ${percentage}%"></div>
                </div>
            </div>
            <div class="progress-list">
        `;

        let listHTML = '';
        window.resources.forEach(res => {
            const isCompleted = progress.includes(res.title);
            listHTML += `
                <div class="progress-item ${isCompleted ? 'completed' : ''}">
                    <div class="progress-info">
                        <div class="progress-check" onclick="window.toggleProgressItem('${res.title.replace(/'/g, "\\'")}')">
                            ${isCompleted ? '<i data-lucide="check"></i>' : ''}
                        </div>
                        <div>
                            <div class="progress-title">${res.title}</div>
                            <span class="progress-category">${res.category}</span>
                        </div>
                    </div>
                    <a href="${res.link}" target="_blank" class="btn-icon-only">
                        <i data-lucide="external-link" style="width: 16px; height: 16px;"></i>
                    </a>
                </div>
            `;
        });

        container.innerHTML = statsHTML + listHTML + '</div>';

        // Expose toggle function globally for the onclick handler
        window.toggleProgressItem = toggleProgress;

        if (window.lucide) window.lucide.createIcons();
    }

    // --- Animations ---
    function animateDashboardEntry() {
        const sidebar = document.querySelector('.sidebar');
        const header = document.querySelector('.dashboard-header');
        const cards = document.querySelectorAll('.resource-card');

        // Reset initial states
        sidebar.style.opacity = '0';
        sidebar.style.transform = 'translateX(-20px)';

        header.style.opacity = '0';
        header.style.transform = 'translateY(-20px)';

        cards.forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
        });

        // Animate Sidebar
        setTimeout(() => {
            sidebar.style.transition = 'all 0.6s ease';
            sidebar.style.opacity = '1';
            sidebar.style.transform = 'translateX(0)';
        }, 100);

        // Animate Header
        setTimeout(() => {
            header.style.transition = 'all 0.6s ease';
            header.style.opacity = '1';
            header.style.transform = 'translateY(0)';
        }, 300);

        // Animate Cards Staggered
        cards.forEach((card, index) => {
            setTimeout(() => {
                card.style.transition = 'all 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, 500 + (index * 100));
        });
    }
});
