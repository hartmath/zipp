// Screen Management
let currentScreen = 'welcomeScreen';
const screens = [
    'welcomeScreen',
    'onboarding1', 
    'interestScreen',
    'friendsScreen',
    'swipeScreen',
    'mainApp',
    'profileScreen',
    'personalProfileScreen',
    'createScreen',
    'searchScreen',
    'messagesScreen',
    'settingsScreen'
];

// Screen Navigation Functions
function showScreen(screenId) {
    // Hide all screens
    screens.forEach(screen => {
        const element = document.getElementById(screen);
        if (element) {
            element.classList.remove('active');
        }
    });
    
    // Show target screen
    const targetScreen = document.getElementById(screenId);
    if (targetScreen) {
        targetScreen.classList.add('active');
        currentScreen = screenId;
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Welcome Screen Event Listeners
    const loginBtn = document.getElementById('loginBtn');
    const signupBtn = document.getElementById('signupBtn');
    const skipBtn = document.getElementById('skipBtn');
    
    if (loginBtn) {
        loginBtn.addEventListener('click', function() {
            showModal('loginModal');
        });
    }
    
    if (signupBtn) {
        signupBtn.addEventListener('click', function() {
            showModal('signupModal');
        });
    }
    
    if (skipBtn) {
        skipBtn.addEventListener('click', function() {
            showScreen('onboarding1');
        });
    }
    
    // Onboarding Screen 1
    const nextBtn1 = document.getElementById('nextBtn1');
    if (nextBtn1) {
        nextBtn1.addEventListener('click', function() {
            showScreen('interestScreen');
        });
    }
    
    // Interest Selection Screen
    const skipInterestBtn = document.getElementById('skipInterestBtn');
    const nextBtn2 = document.getElementById('nextBtn2');
    const interestBtns = document.querySelectorAll('.interest-btn');
    
    if (skipInterestBtn) {
        skipInterestBtn.addEventListener('click', function() {
            showScreen('friendsScreen');
        });
    }
    
    if (nextBtn2) {
        nextBtn2.addEventListener('click', function() {
            showScreen('friendsScreen');
        });
    }
    
    // Interest button selection
    interestBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            this.classList.toggle('selected');
        });
    });
    
    // Friends Screen
    const skipFriendsBtn = document.getElementById('skipFriendsBtn');
    const nextBtn3 = document.getElementById('nextBtn3');
    const friendItems = document.querySelectorAll('.friend-item');
    
    if (skipFriendsBtn) {
        skipFriendsBtn.addEventListener('click', function() {
            showScreen('swipeScreen');
        });
    }
    
    if (nextBtn3) {
        nextBtn3.addEventListener('click', function() {
            showScreen('swipeScreen');
        });
    }
    
    // Friend selection
    friendItems.forEach(item => {
        item.addEventListener('click', function() {
            this.classList.toggle('selected');
            const check = this.querySelector('.friend-check');
            if (this.classList.contains('selected')) {
                if (!check) {
                    const checkIcon = document.createElement('div');
                    checkIcon.className = 'friend-check';
                    checkIcon.innerHTML = '<i class="fas fa-check"></i>';
                    this.insertBefore(checkIcon, this.firstChild);
                }
            } else {
                if (check) {
                    check.remove();
                }
            }
        });
    });
    
    // Swipe Screen
    const startWatchingBtn = document.getElementById('startWatchingBtn');
    if (startWatchingBtn) {
        startWatchingBtn.addEventListener('click', function() {
            showScreen('mainApp');
        });
    }
    
    // Initialize bottom navigation for all screens
    initializeBottomNavigation();
    
    // Profile Screen
    const backBtns = document.querySelectorAll('.back-btn');
    backBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            showScreen('mainApp');
        });
    });
    
    // Modal functionality
    initializeModals();
    
    // Search functionality
    initializeSearch();
    
    // Settings functionality
    initializeSettings();
}

// Modal Functions
function showModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'block';
    }
}

function hideModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'none';
    }
}

function initializeModals() {
    // Close buttons
    const closeBtns = document.querySelectorAll('.close');
    closeBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const modal = this.closest('.modal');
            if (modal) {
                modal.style.display = 'none';
            }
        });
    });
    
    // Modal switching
    const showSignup = document.getElementById('showSignup');
    const showLogin = document.getElementById('showLogin');
    
    if (showSignup) {
        showSignup.addEventListener('click', function(e) {
            e.preventDefault();
            hideModal('loginModal');
            showModal('signupModal');
        });
    }
    
    if (showLogin) {
        showLogin.addEventListener('click', function(e) {
            e.preventDefault();
            hideModal('signupModal');
            showModal('loginModal');
        });
    }
    
    // Close modal when clicking outside
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                this.style.display = 'none';
            }
        });
    });
    
    // Form submissions
    const authForms = document.querySelectorAll('.auth-form');
    authForms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            // Here you would typically handle the form submission
            alert('Form submitted! (This is a demo)');
            hideModal('loginModal');
            hideModal('signupModal');
            showScreen('mainApp');
        });
    });
}

// Search functionality
function initializeSearch() {
    const searchInput = document.querySelector('.main-search-input');
    const categoryBtns = document.querySelectorAll('.category-btn');
    const recentItems = document.querySelectorAll('.recent-item');
    const removeBtns = document.querySelectorAll('.remove-btn');
    
    // Category selection
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            categoryBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // Remove recent search items
    removeBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const recentItem = this.closest('.recent-item');
            if (recentItem) {
                recentItem.remove();
            }
        });
    });
    
    // Search input functionality
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            // Here you would implement search functionality
            console.log('Searching for:', this.value);
        });
    }
}

// Settings functionality
function initializeSettings() {
    const settingsItems = document.querySelectorAll('.settings-item');
    
    settingsItems.forEach(item => {
        item.addEventListener('click', function() {
            if (this.classList.contains('logout')) {
                if (confirm('Are you sure you want to log out?')) {
                    showScreen('welcomeScreen');
                }
            } else {
                // Here you would navigate to specific settings pages
                alert('Settings feature: ' + this.querySelector('span').textContent);
            }
        });
    });
}

// Action buttons in main app
document.addEventListener('click', function(e) {
    // Heart button
    if (e.target.closest('.action-item') && e.target.closest('.action-item').querySelector('.fa-heart')) {
        const heartIcon = e.target.closest('.action-item').querySelector('.fa-heart');
        heartIcon.classList.toggle('fas');
        heartIcon.classList.toggle('far');
        if (heartIcon.classList.contains('fas')) {
            heartIcon.style.color = '#ff4757';
        } else {
            heartIcon.style.color = '#fff';
        }
    }
    
    // Bookmark button
    if (e.target.closest('.action-item') && e.target.closest('.action-item').querySelector('.fa-bookmark')) {
        const bookmarkIcon = e.target.closest('.action-item').querySelector('.fa-bookmark');
        bookmarkIcon.classList.toggle('fas');
        bookmarkIcon.classList.toggle('far');
        if (bookmarkIcon.classList.contains('fas')) {
            bookmarkIcon.style.color = '#00C896';
        } else {
            bookmarkIcon.style.color = '#fff';
        }
    }
    
    // Share button
    if (e.target.closest('.action-item') && e.target.closest('.action-item').querySelector('.fa-share')) {
        alert('Share functionality would be implemented here');
    }
    
    // Zipp button
    if (e.target.closest('.zipp-btn')) {
        alert('Zipp functionality would be implemented here');
    }
});

// Tab functionality in profile
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('tab-btn')) {
        const tabBtns = document.querySelectorAll('.tab-btn');
        tabBtns.forEach(btn => btn.classList.remove('active'));
        e.target.classList.add('active');
    }
});

// Chat functionality
function initializeChat() {
    const chatInput = document.getElementById('chatInput');
    const chatSendBtn = document.getElementById('chatSendBtn');
    const chatMessages = document.getElementById('chatMessages');
    
    if (!chatInput || !chatSendBtn || !chatMessages) return;
    
    // Send message functionality
    function sendMessage() {
        const message = chatInput.value.trim();
        if (!message) return;
        
        // Create message bubble
        const messageBubble = document.createElement('div');
        messageBubble.className = 'message-bubble sent';
        messageBubble.innerHTML = `
            <div class="message-content">
                <p>${message}</p>
                <span class="message-time">${getCurrentTime()}</span>
            </div>
        `;
        
        // Remove typing indicator
        const typingIndicator = chatMessages.querySelector('.typing-indicator');
        if (typingIndicator) {
            typingIndicator.remove();
        }
        
        // Add message to chat
        chatMessages.appendChild(messageBubble);
        chatInput.value = '';
        
        // Scroll to bottom
        chatMessages.scrollTop = chatMessages.scrollHeight;
        
        // Simulate response after 2 seconds
        setTimeout(() => {
            simulateResponse();
        }, 2000);
    }
    
    // Simulate response from other user
    function simulateResponse() {
        const responses = [
            "That's awesome! 😊",
            "I totally agree!",
            "Thanks for sharing!",
            "That's so cool! 🔥",
            "I love that!",
            "Amazing! ✨",
            "That's incredible!",
            "Wow, that's great!",
            "I'm so happy for you!",
            "That sounds amazing!"
        ];
        
        const randomResponse = responses[Math.floor(Math.random() * responses.length)];
        
        const messageBubble = document.createElement('div');
        messageBubble.className = 'message-bubble received';
        messageBubble.innerHTML = `
            <div class="message-content">
                <p>${randomResponse}</p>
                <span class="message-time">${getCurrentTime()}</span>
            </div>
        `;
        
        chatMessages.appendChild(messageBubble);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
    
    // Get current time
    function getCurrentTime() {
        const now = new Date();
        return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }
    
    // Event listeners
    chatSendBtn.addEventListener('click', sendMessage);
    
    chatInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });
    
    // Show typing indicator when user starts typing
    let typingTimeout;
    chatInput.addEventListener('input', function() {
        // Clear existing timeout
        clearTimeout(typingTimeout);
        
        // Remove existing typing indicator
        const existingTyping = chatMessages.querySelector('.typing-indicator');
        if (existingTyping) {
            existingTyping.remove();
        }
        
        // Show typing indicator if there's text
        if (this.value.trim()) {
            const typingIndicator = document.createElement('div');
            typingIndicator.className = 'typing-indicator';
            typingIndicator.innerHTML = `
                <div class="typing-dots">
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
            `;
            chatMessages.appendChild(typingIndicator);
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }
        
        // Hide typing indicator after 3 seconds of no typing
        typingTimeout = setTimeout(() => {
            const typingIndicator = chatMessages.querySelector('.typing-indicator');
            if (typingIndicator) {
                typingIndicator.remove();
            }
        }, 3000);
    });
    
    // Chat action buttons
    const chatActionBtns = document.querySelectorAll('.chat-action-btn');
    chatActionBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const icon = this.querySelector('i');
            if (icon.classList.contains('fa-phone')) {
                alert('Voice call would start here');
            } else if (icon.classList.contains('fa-video')) {
                alert('Video call would start here');
            } else if (icon.classList.contains('fa-ellipsis-v')) {
                alert('More options would appear here');
            }
        });
    });
    
    // Attachment button
    const attachmentBtn = document.querySelector('.chat-attachment-btn');
    if (attachmentBtn) {
        attachmentBtn.addEventListener('click', function() {
            alert('Attachment options would appear here');
        });
    }
    
    // Emoji button
    const emojiBtn = document.querySelector('.chat-emoji-btn');
    if (emojiBtn) {
        emojiBtn.addEventListener('click', function() {
            alert('Emoji picker would open here');
        });
    }
}

// Create screen functionality
document.addEventListener('click', function(e) {
    if (e.target.closest('.record-btn')) {
        const recordBtn = e.target.closest('.record-btn');
        const icon = recordBtn.querySelector('i');
        if (icon.classList.contains('fa-circle')) {
            icon.classList.remove('fa-circle');
            icon.classList.add('fa-stop');
            recordBtn.style.background = '#ff4757';
            alert('Recording started!');
        } else {
            icon.classList.remove('fa-stop');
            icon.classList.add('fa-circle');
            recordBtn.style.background = '#ff4757';
            alert('Recording stopped!');
        }
    }
    
    if (e.target.closest('.flip-btn')) {
        alert('Camera flip functionality');
    }
    
    if (e.target.closest('.music-btn')) {
        alert('Music selection would open here');
    }
    
    if (e.target.closest('.effect-btn')) {
        const effectBtn = e.target.closest('.effect-btn');
        effectBtn.classList.toggle('selected');
    }
    
    if (e.target.closest('.text-btn')) {
        alert('Text editor would open here');
    }
    
    if (e.target.closest('.sticker-btn')) {
        alert('Sticker selection would open here');
    }
});

// Notification button
document.addEventListener('click', function(e) {
    if (e.target.closest('.notification-btn')) {
        alert('Notifications would be shown here');
    }
});

// Visit button
document.addEventListener('click', function(e) {
    if (e.target.closest('.visit-btn')) {
        alert('Visit profile functionality');
    }
});

// See more functionality
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('see-more')) {
        e.target.textContent = e.target.textContent === 'See More' ? 'See Less' : 'See More';
        // Here you would expand/collapse the description
    }
});

// Post button in create screen
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('post-btn')) {
        alert('Post would be published here');
        showScreen('mainApp');
    }
});

// New message button
document.addEventListener('click', function(e) {
    if (e.target.closest('.new-message-btn')) {
        alert('New message composer would open here');
    }
});

// Share button in profile
document.addEventListener('click', function(e) {
    if (e.target.closest('.share-btn')) {
        alert('Share profile functionality');
    }
});

// Dropdown button in profile
document.addEventListener('click', function(e) {
    if (e.target.closest('.dropdown-btn') || e.target.closest('.more-btn')) {
        alert('Dropdown menu would open here');
    }
});

// Action buttons in profile
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('action-btn')) {
        if (e.target.classList.contains('primary')) {
            alert('Follow/Unfollow functionality');
        } else if (e.target.classList.contains('secondary')) {
            alert('Message user functionality');
        }
    }
});

// Bio links
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('bio-link')) {
        alert('External link would open here');
    }
});

// Content items in profile
document.addEventListener('click', function(e) {
    if (e.target.closest('.content-item')) {
        alert('Video would play here');
    }
});

// Trending items
document.addEventListener('click', function(e) {
    if (e.target.closest('.trending-item')) {
        alert('Trending content would be shown here');
    }
});

// Recent search items
document.addEventListener('click', function(e) {
    if (e.target.closest('.recent-item') && !e.target.closest('.remove-btn')) {
        const searchText = e.target.closest('.recent-item').querySelector('span').textContent;
        const searchInput = document.querySelector('.main-search-input');
        if (searchInput) {
            searchInput.value = searchText;
        }
    }
});

// Video Feed Functionality
let currentVideoIndex = 0;
const totalVideos = 5;
let isScrolling = false;
let scrollLocked = false;

function initializeVideoFeed() {
    const videoFeed = document.getElementById('videoFeed');
    const scrollDots = document.querySelectorAll('.scroll-dot');
    
    if (!videoFeed) return;
    
    // Touch/swipe functionality
    let startY = 0;
    let startTime = 0;
    let isDragging = false;
    
    videoFeed.addEventListener('touchstart', function(e) {
        if (isScrolling) return;
        startY = e.touches[0].clientY;
        startTime = Date.now();
        isDragging = true;
    }, { passive: true });
    
    videoFeed.addEventListener('touchmove', function(e) {
        if (!isDragging || isScrolling) return;
        e.preventDefault();
    }, { passive: false });
    
    videoFeed.addEventListener('touchend', function(e) {
        if (!isDragging || isScrolling || scrollLocked) return;
        isDragging = false;
        
        const endY = e.changedTouches[0].clientY;
        const endTime = Date.now();
        const deltaY = startY - endY;
        const deltaTime = endTime - startTime;
        
        // Minimum swipe distance and maximum time for a valid swipe
        if (Math.abs(deltaY) > 150 && deltaTime < 500) {
            // Lock scrolling temporarily to prevent rapid swipes
            scrollLocked = true;
            setTimeout(() => { scrollLocked = false; }, 800);
            
            if (deltaY > 0) {
                // Swipe up - next video
                nextVideo();
            } else {
                // Swipe down - previous video
                previousVideo();
            }
        }
    }, { passive: true });
    
    // Mouse wheel support for desktop with debounce
    let wheelTimeout;
    videoFeed.addEventListener('wheel', function(e) {
        e.preventDefault();
        if (isScrolling || scrollLocked) return;
        
        // Clear existing timeout
        clearTimeout(wheelTimeout);
        
        // Set a timeout to prevent rapid scrolling
        wheelTimeout = setTimeout(() => {
            if (Math.abs(e.deltaY) > 100) { // Only trigger on significant scroll
                // Lock scrolling temporarily
                scrollLocked = true;
                setTimeout(() => { scrollLocked = false; }, 1000);
                
                if (e.deltaY > 0) {
                    nextVideo();
                } else {
                    previousVideo();
                }
            }
        }, 150);
    }, { passive: false });
    
    // Keyboard support
    document.addEventListener('keydown', function(e) {
        if (currentScreen !== 'mainApp') return;
        
        switch(e.key) {
            case 'ArrowUp':
                e.preventDefault();
                previousVideo();
                break;
            case 'ArrowDown':
                e.preventDefault();
                nextVideo();
                break;
            case ' ':
                e.preventDefault();
                togglePlayPause();
                break;
        }
    });
    
    // Scroll dot click functionality
    scrollDots.forEach((dot, index) => {
        dot.addEventListener('click', function() {
            goToVideo(index);
        });
    });
}

function nextVideo() {
    if (isScrolling || scrollLocked) return;
    
    if (currentVideoIndex < totalVideos - 1) {
        currentVideoIndex++;
        showVideo(currentVideoIndex);
    }
}

function previousVideo() {
    if (isScrolling || scrollLocked) return;
    
    if (currentVideoIndex > 0) {
        currentVideoIndex--;
        showVideo(currentVideoIndex);
    }
}

function goToVideo(index) {
    if (isScrolling || index === currentVideoIndex) return;
    
    currentVideoIndex = index;
    showVideo(currentVideoIndex);
}

function showVideo(index) {
    if (isScrolling) return;
    isScrolling = true;
    
    // Pause all videos first
    pauseAllVideos();
    
    // Hide all videos
    const videoItems = document.querySelectorAll('.video-item');
    const scrollDots = document.querySelectorAll('.scroll-dot');
    
    videoItems.forEach(item => {
        item.classList.remove('active', 'prev', 'next');
    });
    
    scrollDots.forEach(dot => {
        dot.classList.remove('active');
    });
    
    // Show target video
    const targetVideo = document.querySelector(`[data-video="${index + 1}"]`);
    const targetDot = document.querySelector(`.scroll-dot[data-video="${index + 1}"]`);
    
    if (targetVideo) {
        targetVideo.classList.add('active');
        
        // Set previous and next video classes for smooth transitions
        if (index > 0) {
            const prevVideo = document.querySelector(`[data-video="${index}"]`);
            if (prevVideo) prevVideo.classList.add('prev');
        }
        
        if (index < totalVideos - 1) {
            const nextVideo = document.querySelector(`[data-video="${index + 2}"]`);
            if (nextVideo) nextVideo.classList.add('next');
        }
    }
    
    if (targetDot) {
        targetDot.classList.add('active');
    }
    
    // Auto-play the current video
    setTimeout(() => {
        const currentVideoElement = targetVideo.querySelector('.video-element');
        if (currentVideoElement) {
            currentVideoElement.play().catch(e => console.log('Auto-play failed:', e));
            isPlaying = true;
            
            // Update UI to show playing state
            const playButton = targetVideo.querySelector('.play-button');
            const playPauseBtn = targetVideo.querySelector('.play-pause-btn');
            const playIcon = playPauseBtn ? playPauseBtn.querySelector('i') : null;
            
            if (playButton) {
                playButton.style.display = 'none';
            }
            if (playIcon) {
                playIcon.classList.remove('fa-play');
                playIcon.classList.add('fa-pause');
            }
        }
    }, 100);
    
    // Reset scrolling flag
    setTimeout(() => {
        isScrolling = false;
    }, 300);
}

// Video Controls Functionality
function initializeVideoControls() {
    const playButtons = document.querySelectorAll('.play-button');
    const playPauseBtns = document.querySelectorAll('.play-pause-btn');
    const volumeBtns = document.querySelectorAll('.volume-btn');
    
    // Main play button functionality
    playButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            scrollLocked = true;
            setTimeout(() => { scrollLocked = false; }, 500);
            togglePlayPause();
        });
    });
    
    // Play/pause control buttons
    playPauseBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            scrollLocked = true;
            setTimeout(() => { scrollLocked = false; }, 500);
            togglePlayPause();
        });
    });
    
    // Volume control buttons
    volumeBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            scrollLocked = true;
            setTimeout(() => { scrollLocked = false; }, 500);
            toggleVolume();
        });
    });
    
    // Video click to play/pause
    const videoPlaceholders = document.querySelectorAll('.video-placeholder');
    videoPlaceholders.forEach(placeholder => {
        placeholder.addEventListener('click', function(e) {
            if (!e.target.closest('.play-button') && !e.target.closest('.control-btn')) {
                scrollLocked = true;
                setTimeout(() => { scrollLocked = false; }, 300);
                togglePlayPause();
            }
        });
    });
}

let isPlaying = false;
let isMuted = false;

function pauseAllVideos() {
    const videos = document.querySelectorAll('.video-element');
    videos.forEach(video => {
        video.pause();
    });
}

function playCurrentVideo() {
    const currentVideo = document.querySelector('.video-item.active .video-element');
    if (currentVideo) {
        currentVideo.play().catch(e => console.log('Video play failed:', e));
    }
}

function togglePlayPause() {
    const currentVideo = document.querySelector('.video-item.active');
    if (!currentVideo) return;
    
    const videoElement = currentVideo.querySelector('.video-element');
    const playButton = currentVideo.querySelector('.play-button');
    const playPauseBtn = currentVideo.querySelector('.play-pause-btn');
    const playIcon = playPauseBtn ? playPauseBtn.querySelector('i') : null;
    
    if (!videoElement) return;
    
    if (videoElement.paused) {
        // Play video
        videoElement.play().catch(e => console.log('Video play failed:', e));
        isPlaying = true;
        
        // Show pause state
        if (playButton) {
            playButton.style.display = 'none';
        }
        if (playIcon) {
            playIcon.classList.remove('fa-play');
            playIcon.classList.add('fa-pause');
        }
        
        console.log('Video playing...');
        
    } else {
        // Pause video
        videoElement.pause();
        isPlaying = false;
        
        // Show play state
        if (playButton) {
            playButton.style.display = 'flex';
        }
        if (playIcon) {
            playIcon.classList.remove('fa-pause');
            playIcon.classList.add('fa-play');
        }
        
        console.log('Video paused...');
    }
}

function toggleVolume() {
    const currentVideo = document.querySelector('.video-item.active');
    if (!currentVideo) return;
    
    const videoElement = currentVideo.querySelector('.video-element');
    const volumeBtn = currentVideo.querySelector('.volume-btn i');
    
    if (!videoElement || !volumeBtn) return;
    
    isMuted = !isMuted;
    videoElement.muted = isMuted;
    
    if (isMuted) {
        volumeBtn.classList.remove('fa-volume-up');
        volumeBtn.classList.add('fa-volume-mute');
    } else {
        volumeBtn.classList.remove('fa-volume-mute');
        volumeBtn.classList.add('fa-volume-up');
    }
    
    console.log(isMuted ? 'Volume muted' : 'Volume unmuted');
}

// Enhanced action button functionality
function initializeEnhancedActions() {
    // Heart button with animation
    document.addEventListener('click', function(e) {
        if (e.target.closest('.action-item') && e.target.closest('.action-item').querySelector('.fa-heart')) {
            const heartIcon = e.target.closest('.action-item').querySelector('.fa-heart');
            const countSpan = e.target.closest('.action-item').querySelector('.action-count');
            
            heartIcon.classList.toggle('fas');
            heartIcon.classList.toggle('far');
            
            if (heartIcon.classList.contains('fas')) {
                heartIcon.style.color = '#ff4757';
                heartIcon.style.transform = 'scale(1.3)';
                setTimeout(() => {
                    heartIcon.style.transform = 'scale(1)';
                }, 200);
                
                // Increment count
                if (countSpan) {
                    const currentCount = parseInt(countSpan.textContent.replace(/[^\d]/g, ''));
                    const newCount = currentCount + 1;
                    countSpan.textContent = formatCount(newCount);
                }
            } else {
                heartIcon.style.color = '#fff';
                
                // Decrement count
                if (countSpan) {
                    const currentCount = parseInt(countSpan.textContent.replace(/[^\d]/g, ''));
                    const newCount = Math.max(0, currentCount - 1);
                    countSpan.textContent = formatCount(newCount);
                }
            }
        }
        
        // Bookmark button with animation
        if (e.target.closest('.action-item') && e.target.closest('.action-item').querySelector('.fa-bookmark')) {
            const bookmarkIcon = e.target.closest('.action-item').querySelector('.fa-bookmark');
            const countSpan = e.target.closest('.action-item').querySelector('.action-count');
            
            bookmarkIcon.classList.toggle('fas');
            bookmarkIcon.classList.toggle('far');
            
            if (bookmarkIcon.classList.contains('fas')) {
                bookmarkIcon.style.color = '#00C896';
                bookmarkIcon.style.transform = 'scale(1.3)';
                setTimeout(() => {
                    bookmarkIcon.style.transform = 'scale(1)';
                }, 200);
                
                // Increment count
                if (countSpan) {
                    const currentCount = parseInt(countSpan.textContent.replace(/[^\d]/g, ''));
                    const newCount = currentCount + 1;
                    countSpan.textContent = formatCount(newCount);
                }
            } else {
                bookmarkIcon.style.color = '#fff';
                
                // Decrement count
                if (countSpan) {
                    const currentCount = parseInt(countSpan.textContent.replace(/[^\d]/g, ''));
                    const newCount = Math.max(0, currentCount - 1);
                    countSpan.textContent = formatCount(newCount);
                }
            }
        }
    });
}

function formatCount(count) {
    if (count >= 1000000) {
        return (count / 1000000).toFixed(1) + 'M';
    } else if (count >= 1000) {
        return (count / 1000).toFixed(1) + 'K';
    } else {
        return count.toString();
    }
}

// Initialize video functionality when main app is shown
function initializeMainApp() {
    initializeVideoFeed();
    initializeVideoControls();
    initializeEnhancedActions();
}

// Update the existing showScreen function to initialize functionality
const originalShowScreen = showScreen;
showScreen = function(screenId) {
    originalShowScreen(screenId);
    
    if (screenId === 'mainApp') {
        // Reset video state when entering main app
        currentVideoIndex = 0;
        isPlaying = false;
        isMuted = false;
        
        // Initialize video functionality
        setTimeout(() => {
            initializeMainApp();
        }, 100);
    } else if (screenId === 'messagesScreen') {
        // Initialize chat functionality
        setTimeout(() => {
            initializeChat();
        }, 100);
    } else if (screenId === 'personalProfileScreen') {
        // Initialize personal profile functionality
        setTimeout(() => {
            initializePersonalProfile();
        }, 100);
    }
};

// Personal Profile functionality
function initializePersonalProfile() {
    // Profile action buttons
    const profileActionBtns = document.querySelectorAll('.profile-action-btn');
    profileActionBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const icon = this.querySelector('i');
            if (icon.classList.contains('fa-cog')) {
                showScreen('settingsScreen');
            } else if (icon.classList.contains('fa-share')) {
                alert('Share profile functionality');
            }
        });
    });
    
    // Edit profile button
    const editProfileBtn = document.querySelector('.edit-profile-btn');
    if (editProfileBtn) {
        editProfileBtn.addEventListener('click', function() {
            alert('Edit profile picture functionality');
        });
    }
    
    // Profile action buttons
    const editProfileActionBtn = document.querySelector('.edit-profile-action-btn');
    const shareProfileActionBtn = document.querySelector('.share-profile-action-btn');
    
    if (editProfileActionBtn) {
        editProfileActionBtn.addEventListener('click', function() {
            alert('Edit profile functionality');
        });
    }
    
    if (shareProfileActionBtn) {
        shareProfileActionBtn.addEventListener('click', function() {
            alert('Share profile functionality');
        });
    }
    

    
    // Personal content items
    const personalContentItems = document.querySelectorAll('.personal-content-item');
    personalContentItems.forEach(item => {
        item.addEventListener('click', function() {
            alert('View personal content');
        });
    });
    

    
    // Personal content actions
    const personalContentActions = document.querySelectorAll('.personal-content-action');
    personalContentActions.forEach(action => {
        action.addEventListener('click', function(e) {
            e.stopPropagation();
            const heartIcon = this.querySelector('i');
            const countSpan = this.querySelector('span');
            
            if (heartIcon.classList.contains('fas')) {
                heartIcon.classList.remove('fas');
                heartIcon.classList.add('far');
                heartIcon.style.color = '#fff';
                
                // Decrement count
                const currentCount = parseInt(countSpan.textContent);
                countSpan.textContent = Math.max(0, currentCount - 1);
            } else {
                heartIcon.classList.remove('far');
                heartIcon.classList.add('fas');
                heartIcon.style.color = '#ff4757';
                
                // Increment count
                const currentCount = parseInt(countSpan.textContent);
                countSpan.textContent = currentCount + 1;
            }
        });
    });
}

// Bottom Navigation Function
function initializeBottomNavigation() {
    // Get all bottom navigation elements across all screens
    const allBottomNavs = document.querySelectorAll('.bottom-nav');
    
    allBottomNavs.forEach(bottomNav => {
        const navIcons = bottomNav.querySelectorAll('.nav-icon');
        const createBtn = bottomNav.querySelector('.create-btn');
        
        // Add click listeners to navigation icons
        navIcons.forEach((icon, index) => {
            icon.addEventListener('click', function() {
                console.log('Navigation clicked:', index, this.querySelector('i').className);
                switch(index) {
                    case 0: // Home
                        showScreen('mainApp');
                        break;
                    case 1: // Search
                        showScreen('searchScreen');
                        break;
                    case 2: // Messages (fa-comment)
                        showScreen('messagesScreen');
                        break;
                    case 3: // Personal Profile (fa-user)
                        showScreen('personalProfileScreen');
                        break;
                    default:
                        console.log('Unknown navigation index:', index);
                }
            });
        });
        
        // Add click listener to create button
        if (createBtn) {
            createBtn.addEventListener('click', function() {
                showScreen('createScreen');
            });
        }
    });
}


