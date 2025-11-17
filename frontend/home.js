// Home Page Component - Contains all home page related functions
let currentCourse = null;
let currentLessonIndex = 0;
let courseProgress = {};
let filteredCourses = [];

// Search Courses
function searchCourses() {
    const searchInput = document.getElementById('searchInput').value.toLowerCase().trim();
    
    if (!searchInput) {
        filteredCourses = [...coursesData];
    } else {
        filteredCourses = coursesData.filter(course =>
            course.title.toLowerCase().includes(searchInput) ||
            course.description.toLowerCase().includes(searchInput) ||
            course.instructor.toLowerCase().includes(searchInput)
        );
    }
    
    displayAllCoursesGrid(filteredCourses);
}

// Display All Courses Grid (for courses page)
function displayAllCoursesGrid(coursesToDisplay) {
    const allCoursesGrid = document.getElementById('allCoursesGrid');
    const noResults = document.getElementById('noResults');
    allCoursesGrid.innerHTML = '';

    if (coursesToDisplay.length === 0) {
        noResults.style.display = 'block';
        return;
    }

    noResults.style.display = 'none';
    coursesToDisplay.forEach(course => {
        const courseCard = document.createElement('div');
        courseCard.className = 'course-card';
        courseCard.innerHTML = `
            <div class="course-card-image">${course.icon}</div>
            <div class="course-card-content">
                <h3>${course.title}</h3>
                <p>${course.description}</p>
                <div class="course-card-footer">
                    <span class="instructor">${course.instructor}</span>
                    <span class="rating">⭐ ${course.rating}</span>
                </div>
            </div>
        `;
        courseCard.onclick = () => openCourse(course.id);
        allCoursesGrid.appendChild(courseCard);
    });
}

// Display Home Page with Trending Courses (6 courses)
function displayHome() {
    const trendingCourses = coursesData.slice(0, 6); // First 6 courses as trending
    filteredCourses = [...trendingCourses];
    displayCoursesGrid(filteredCourses, 'homePage');
    document.getElementById('homePage').style.display = 'block';
    document.getElementById('coursesPage').style.display = 'none';
    document.getElementById('courseDetailPage').style.display = 'none';
}

// Display Courses Page with All Courses
function displayAllCoursesPage() {
    filteredCourses = [...coursesData];
    displayAllCoursesGrid(filteredCourses);
    document.getElementById('searchInput').value = '';
    document.getElementById('homePage').style.display = 'none';
    document.getElementById('coursesPage').style.display = 'block';
    document.getElementById('courseDetailPage').style.display = 'none';
}

// Display Courses Grid (for home page)
function displayCoursesGrid(coursesToDisplay, page = 'homePage') {
    const coursesGrid = document.getElementById('coursesGrid');
    coursesGrid.innerHTML = '';

    coursesToDisplay.forEach(course => {
        const courseCard = document.createElement('div');
        courseCard.className = 'course-card';
        courseCard.innerHTML = `
            <div class="course-card-image">${course.icon}</div>
            <div class="course-card-content">
                <h3>${course.title}</h3>
                <p>${course.description}</p>
                <div class="course-card-footer">
                    <span class="instructor">${course.instructor}</span>
                    <span class="rating">⭐ ${course.rating}</span>
                </div>
            </div>
        `;
        courseCard.onclick = () => openCourse(course.id);
        coursesGrid.appendChild(courseCard);
    });
}

// Initialize LocalStorage with course progress
function initializeProgress() {
    coursesData.forEach(course => {
        const storageKey = `course-${course.id}`;
        if (!localStorage.getItem(storageKey)) {
            const progress = {
                completed: new Array(course.lessons.length).fill(false),
                currentLesson: 0
            };
            localStorage.setItem(storageKey, JSON.stringify(progress));
        }
    });
}

// Load progress for current course
function loadProgress() {
    const storageKey = `course-${currentCourse.id}`;
    courseProgress = JSON.parse(localStorage.getItem(storageKey));
    currentLessonIndex = courseProgress.currentLesson;
}

// Save progress
function saveProgress() {
    const storageKey = `course-${currentCourse.id}`;
    localStorage.setItem(storageKey, JSON.stringify(courseProgress));
}

// Open Course
function openCourse(courseId) {
    currentCourse = coursesData.find(c => c.id === courseId);
    loadProgress();
    displayCourseDetail();
}

// Display Course Detail
function displayCourseDetail() {
    document.getElementById('homePage').style.display = 'none';
    document.getElementById('courseDetailPage').style.display = 'block';

    // Course Info
    document.getElementById('courseDetailTitle').textContent = currentCourse.title;
    document.getElementById('courseDetailInstructor').textContent = currentCourse.instructor;
    document.getElementById('courseDetailDuration').textContent = currentCourse.duration;
    document.getElementById('courseDetailRating').textContent = `⭐ ${currentCourse.rating}`;
    document.getElementById('courseDetailDescription').textContent = currentCourse.description;

    // Display Lessons List
    displayLessonsList();

    // Display Current Lesson
    displayCurrentLesson();

    // Update Navigation Buttons
    updateNavigationButtons();

    // Check if course is completed
    checkCourseCompletion();
}

// Display Lessons List
function displayLessonsList() {
    const lessonsList = document.getElementById('lessonsList');
    lessonsList.innerHTML = '';

    currentCourse.lessons.forEach((lesson, index) => {
        const lessonItem = document.createElement('div');
        lessonItem.className = 'lesson-item';
        
        if (index === currentLessonIndex) {
            lessonItem.classList.add('active');
        }
        if (courseProgress.completed[index]) {
            lessonItem.classList.add('completed');
        }

        lessonItem.innerHTML = `
            <div class="lesson-status">
                ${courseProgress.completed[index] ? '✓' : index + 1}
            </div>
            <span>${lesson.title}</span>
        `;
        lessonItem.onclick = () => jumpToLesson(index);
        lessonsList.appendChild(lessonItem);
    });
}

// Display Current Lesson
function displayCurrentLesson() {
    const lesson = currentCourse.lessons[currentLessonIndex];
    
    document.getElementById('videoTitle').textContent = lesson.title;
    document.getElementById('videoDescription').textContent = lesson.description;
    document.getElementById('videoElement').src = lesson.videoUrl;

    updateProgress();
}

// Update Progress
function updateProgress() {
    const completed = courseProgress.completed.filter(c => c).length;
    const total = currentCourse.lessons.length;
    const percentage = Math.round((completed / total) * 100);

    document.getElementById('progressPercentage').textContent = percentage + '%';
    document.getElementById('progressBar').style.width = percentage + '%';
    document.getElementById('progressText').textContent = `${completed} of ${total} lessons completed`;
}

// Mark Lesson Complete and Next
function nextLesson() {
    courseProgress.completed[currentLessonIndex] = true;

    if (currentLessonIndex < currentCourse.lessons.length - 1) {
        currentLessonIndex++;
        courseProgress.currentLesson = currentLessonIndex;
        saveProgress();
        displayCourseDetail();
    } else {
        saveProgress();
        checkCourseCompletion();
    }
}

// Previous Lesson
function previousLesson() {
    if (currentLessonIndex > 0) {
        currentLessonIndex--;
        courseProgress.currentLesson = currentLessonIndex;
        saveProgress();
        displayCourseDetail();
    }
}

// Jump to Lesson
function jumpToLesson(index) {
    currentLessonIndex = index;
    courseProgress.currentLesson = currentLessonIndex;
    saveProgress();
    displayCourseDetail();
}

// Check Course Completion
function checkCourseCompletion() {
    const allCompleted = courseProgress.completed.every(c => c);
    
    if (allCompleted) {
        displayCertificate();
        document.getElementById('nextBtn').disabled = true;
        document.getElementById('nextBtn').textContent = '✓ Course Completed';
    }
}

// Display Certificate
function displayCertificate() {
    const certificateContainer = document.getElementById('certificateContainer');
    document.getElementById('certificateCourseName').textContent = currentCourse.title;
    document.getElementById('certificateDate').textContent = `Date: ${new Date().toLocaleDateString()}`;
    
    certificateContainer.classList.add('show');
}

// Go Home
function goHome() {
    displayHome();
}

// Go to Courses Page (all 13 courses with search)
function goToCourses() {
    displayAllCoursesPage();
}

// Show Login Modal
function showLogin() {
    window.location.href = 'login.html';
}

// Show Signup Modal
function showSignup() {
    window.location.href = 'signup.html';
}

// Update Navigation Buttons
function updateNavigationButtons() {
    const allCompleted = courseProgress.completed.every(c => c);
    
    if (currentLessonIndex === 0) {
        document.getElementById('prevBtn').disabled = true;
    } else {
        document.getElementById('prevBtn').disabled = false;
    }

    if (allCompleted) {
        document.getElementById('nextBtn').disabled = true;
        document.getElementById('nextBtn').textContent = '✓ Course Completed';
    } else {
        document.getElementById('nextBtn').disabled = false;
        if (currentLessonIndex === currentCourse.lessons.length - 1) {
            document.getElementById('nextBtn').textContent = 'Complete Course & Get Certificate →';
        } else {
            document.getElementById('nextBtn').textContent = 'Mark Complete & Next →';
        }
    }
}

// Initialize
window.addEventListener('DOMContentLoaded', () => {
    initializeProgress();
    displayHome();
    checkAuthStatus();
    
    // Add search functionality on Enter key
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('keypress', (event) => {
            if (event.key === 'Enter') {
                searchCourses();
            }
        });
    }
});

// ===== AUTHENTICATION FUNCTIONS =====

// Check if user is logged in and update navigation
function checkAuthStatus() {
    const authToken = localStorage.getItem('authToken');
    const authLinks = document.getElementById('authLinks');
    const userLinks = document.getElementById('userLinks');

    if (authToken) {
        // User is logged in - show profile and logout
        authLinks.style.display = 'none';
        userLinks.style.display = 'flex';
    } else {
        // User is logged out - show login and signup
        authLinks.style.display = 'flex';
        userLinks.style.display = 'none';
    }
}

// Show Profile Page
function showProfile() {
    const homePage = document.getElementById('homePage');
    const coursesPage = document.getElementById('coursesPage');
    const courseDetailPage = document.getElementById('courseDetailPage');
    const profilePage = document.getElementById('profilePage');

    homePage.style.display = 'none';
    coursesPage.style.display = 'none';
    courseDetailPage.style.display = 'none';
    profilePage.style.display = 'block';

    // Load profile data
    loadProfileData();
}

// Load and display user profile data
function loadProfileData() {
    const userName = localStorage.getItem('userName');
    const userEmail = localStorage.getItem('userEmail');
    
    // Set profile information
    document.getElementById('profileName').textContent = userName || 'User';
    document.getElementById('profileEmail').textContent = userEmail || 'No email';

    // Load enrolled courses from localStorage
    const enrolledCourses = JSON.parse(localStorage.getItem('enrolledCourses') || '[]');
    const completedCourses = JSON.parse(localStorage.getItem('completedCourses') || '[]');
    const certificates = JSON.parse(localStorage.getItem('certificates') || '[]');

    // Update stats
    document.getElementById('enrolledCoursesCount').textContent = enrolledCourses.length;
    document.getElementById('completedCoursesCount').textContent = completedCourses.length;
    document.getElementById('certificatesCount').textContent = certificates.length;

    // Display enrolled courses
    const enrolledCoursesList = document.getElementById('enrolledCoursesList');
    if (enrolledCourses.length > 0) {
        enrolledCoursesList.innerHTML = enrolledCourses.map(courseId => {
            const course = coursesData.find(c => c.id === courseId);
            if (course) {
                return `
                    <div class="enrolled-course-item">
                        <div>
                            <h4>${course.title}</h4>
                            <p>Instructor: ${course.instructor}</p>
                        </div>
                        <button class="btn" onclick="openCourse(${courseId})">Continue →</button>
                    </div>
                `;
            }
            return '';
        }).join('');
    }
}

// Handle Logout
function handleLogout() {
    // Clear authentication data from localStorage
    localStorage.removeItem('authToken');
    localStorage.removeItem('userId');
    localStorage.removeItem('userName');
    
    // Update navigation
    checkAuthStatus();
    
    // Redirect to home
    displayHome();
}

// Redirect to Login Page
function showLogin() {
    window.location.href = 'login.html';
}

// Redirect to Signup Page
function showSignup() {
    window.location.href = 'signup.html';
}
