// Courses Data - All course information
const coursesData = [
    {
        id: 1,
        title: 'Web Development Fundamentals',
        description: 'Learn the basics of HTML, CSS, and JavaScript to build responsive websites.',
        instructor: 'John Smith',
        duration: '4 weeks',
        rating: '4.8',
        icon: '🌐',
        lessons: [
            {
                id: 1,
                title: 'Introduction to Web Development',
                description: 'Get started with the fundamentals of web development and understand the core technologies.',
                videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
                duration: '15 min'
            },
            {
                id: 2,
                title: 'HTML Basics',
                description: 'Learn HTML structure, tags, and semantic elements.',
                videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
                duration: '20 min'
            },
            {
                id: 3,
                title: 'CSS Styling',
                description: 'Master CSS for styling and layout with flexbox and grid.',
                videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
                duration: '25 min'
            },
            {
                id: 4,
                title: 'JavaScript Basics',
                description: 'Introduction to JavaScript programming language.',
                videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
                duration: '30 min'
            },
            {
                id: 5,
                title: 'Responsive Design',
                description: 'Learn to make websites work on all devices.',
                videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
                duration: '22 min'
            }
        ]
    },
    {
        id: 2,
        title: 'JavaScript Advanced',
        description: 'Master advanced JavaScript concepts including ES6, async/await, and more.',
        instructor: 'Jane Doe',
        duration: '6 weeks',
        rating: '4.9',
        icon: '⚡',
        lessons: [
            {
                id: 1,
                title: 'ES6 Introduction',
                description: 'Learn ES6 features like arrow functions and destructuring.',
                videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
                duration: '18 min'
            },
            {
                id: 2,
                title: 'Async Programming',
                description: 'Master promises, async/await, and callbacks.',
                videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
                duration: '28 min'
            },
            {
                id: 3,
                title: 'DOM Manipulation',
                description: 'Learn to interact with the DOM effectively.',
                videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
                duration: '20 min'
            }
        ]
    },
    {
        id: 3,
        title: 'React for Beginners',
        description: 'Learn React fundamentals and build interactive user interfaces.',
        instructor: 'Mike Johnson',
        duration: '5 weeks',
        rating: '4.7',
        icon: '⚛️',
        lessons: [
            {
                id: 1,
                title: 'React Basics',
                description: 'Get started with React components and JSX.',
                videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
                duration: '25 min'
            },
            {
                id: 2,
                title: 'Hooks and State',
                description: 'Learn React Hooks for state management.',
                videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
                duration: '30 min'
            },
            {
                id: 3,
                title: 'Props and Components',
                description: 'Master component composition with props.',
                videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
                duration: '22 min'
            },
            {
                id: 4,
                title: 'Routing',
                description: 'Learn React Router for multi-page applications.',
                videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
                duration: '20 min'
            }
        ]
    },
    {
        id: 4,
        title: 'Python for Data Science',
        description: 'Learn Python programming with focus on data analysis and visualization.',
        instructor: 'Sarah Williams',
        duration: '7 weeks',
        rating: '4.8',
        icon: '🐍',
        lessons: [
            {
                id: 1,
                title: 'Python Basics',
                description: 'Introduction to Python syntax and fundamentals.',
                videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
                duration: '25 min'
            },
            {
                id: 2,
                title: 'NumPy and Pandas',
                description: 'Learn data manipulation with NumPy and Pandas.',
                videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
                duration: '35 min'
            },
            {
                id: 3,
                title: 'Data Visualization',
                description: 'Create beautiful visualizations with Matplotlib.',
                videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
                duration: '28 min'
            }
        ]
    },
    {
        id: 5,
        title: 'C Programming Fundamentals',
        description: 'Master C programming language with practical examples and hands-on projects.',
        instructor: 'David Kumar',
        duration: '6 weeks',
        rating: '4.6',
        icon: '🔤',
        lessons: [
            {
                id: 1,
                title: 'Introduction to C',
                description: 'Get started with C programming basics and environment setup.',
                videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
                duration: '20 min'
            },
            {
                id: 2,
                title: 'Variables and Data Types',
                description: 'Learn about variables, data types, and operators in C.',
                videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
                duration: '25 min'
            },
            {
                id: 3,
                title: 'Control Structures',
                description: 'Master if-else, loops, and switch statements.',
                videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
                duration: '30 min'
            },
            {
                id: 4,
                title: 'Functions and Pointers',
                description: 'Understand functions, parameters, and pointer concepts.',
                videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
                duration: '35 min'
            },
            {
                id: 5,
                title: 'Arrays and Strings',
                description: 'Work with arrays, strings, and memory management.',
                videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
                duration: '28 min'
            }
        ]
    },
    {
        id: 6,
        title: 'JavaScript Mastery',
        description: 'Complete JavaScript course from basics to advanced concepts including modern frameworks.',
        instructor: 'Emma Thompson',
        duration: '8 weeks',
        rating: '4.9',
        icon: '✨',
        lessons: [
            {
                id: 1,
                title: 'JavaScript Fundamentals',
                description: 'Introduction to JavaScript syntax and core concepts.',
                videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
                duration: '22 min'
            },
            {
                id: 2,
                title: 'Objects and Arrays',
                description: 'Master working with objects and arrays in JavaScript.',
                videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
                duration: '28 min'
            },
            {
                id: 3,
                title: 'ES6 Features',
                description: 'Learn modern ES6 features and syntax improvements.',
                videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
                duration: '32 min'
            },
            {
                id: 4,
                title: 'Promises and Async',
                description: 'Understand asynchronous programming with promises and async/await.',
                videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
                duration: '30 min'
            },
            {
                id: 5,
                title: 'Web APIs',
                description: 'Learn to work with Web APIs and handle events.',
                videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
                duration: '26 min'
            }
        ]
    },
    {
        id: 7,
        title: 'Data Science with Python',
        description: 'Complete data science program with machine learning, statistics, and real-world projects.',
        instructor: 'Dr. Rajesh Patel',
        duration: '10 weeks',
        rating: '4.9',
        icon: '📊',
        lessons: [
            {
                id: 1,
                title: 'Data Science Basics',
                description: 'Introduction to data science concepts and workflow.',
                videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
                duration: '25 min'
            },
            {
                id: 2,
                title: 'Statistics Fundamentals',
                description: 'Learn statistical concepts essential for data science.',
                videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
                duration: '35 min'
            },
            {
                id: 3,
                title: 'Data Cleaning and Preprocessing',
                description: 'Master techniques for cleaning and preparing data.',
                videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
                duration: '30 min'
            },
            {
                id: 4,
                title: 'Machine Learning Basics',
                description: 'Introduction to machine learning algorithms and models.',
                videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
                duration: '40 min'
            },
            {
                id: 5,
                title: 'Data Visualization Projects',
                description: 'Create stunning visualizations and dashboards with real data.',
                videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
                duration: '32 min'
            }
        ]
    },
    {
        id: 8,
        title: 'Machine Learning Specialization',
        description: 'Comprehensive machine learning course covering supervised and unsupervised learning techniques.',
        instructor: 'Prof. Andrew Chen',
        duration: '12 weeks',
        rating: '4.9',
        icon: '🤖',
        lessons: [
            {
                id: 1,
                title: 'ML Fundamentals',
                description: 'Introduction to machine learning concepts and workflow.',
                videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
                duration: '28 min'
            },
            {
                id: 2,
                title: 'Supervised Learning',
                description: 'Learn regression and classification algorithms.',
                videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
                duration: '35 min'
            },
            {
                id: 3,
                title: 'Unsupervised Learning',
                description: 'Master clustering and dimensionality reduction.',
                videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
                duration: '32 min'
            },
            {
                id: 4,
                title: 'Neural Networks',
                description: 'Deep dive into neural networks and deep learning.',
                videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
                duration: '40 min'
            }
        ]
    },
    {
        id: 9,
        title: 'Cloud Computing with AWS',
        description: 'Learn to build and deploy scalable applications on Amazon Web Services.',
        instructor: 'Lisa Anderson',
        duration: '8 weeks',
        rating: '4.7',
        icon: '☁️',
        lessons: [
            {
                id: 1,
                title: 'AWS Basics',
                description: 'Introduction to AWS services and architecture.',
                videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
                duration: '24 min'
            },
            {
                id: 2,
                title: 'EC2 and Storage',
                description: 'Learn about EC2 instances and S3 storage services.',
                videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
                duration: '30 min'
            },
            {
                id: 3,
                title: 'Databases',
                description: 'Master RDS and DynamoDB for data management.',
                videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
                duration: '28 min'
            },
            {
                id: 4,
                title: 'Security and Deployment',
                description: 'Learn security best practices and deployment strategies.',
                videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
                duration: '32 min'
            }
        ]
    },
    {
        id: 10,
        title: 'UI/UX Design Principles',
        description: 'Master the principles of user interface and user experience design for modern applications.',
        instructor: 'Michael Torres',
        duration: '6 weeks',
        rating: '4.8',
        icon: '🎨',
        lessons: [
            {
                id: 1,
                title: 'Design Fundamentals',
                description: 'Learn the principles of good UI/UX design.',
                videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
                duration: '22 min'
            },
            {
                id: 2,
                title: 'Wireframing and Prototyping',
                description: 'Create wireframes and prototypes for web and mobile apps.',
                videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
                duration: '28 min'
            },
            {
                id: 3,
                title: 'Figma Mastery',
                description: 'Master Figma for professional design work.',
                videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
                duration: '30 min'
            },
            {
                id: 4,
                title: 'User Research',
                description: 'Conduct user research and usability testing.',
                videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
                duration: '25 min'
            }
        ]
    },
    {
        id: 11,
        title: 'Mobile Development with Flutter',
        description: 'Build beautiful cross-platform mobile apps using Flutter and Dart.',
        instructor: 'Chris Wilson',
        duration: '9 weeks',
        rating: '4.8',
        icon: '📱',
        lessons: [
            {
                id: 1,
                title: 'Flutter Basics',
                description: 'Introduction to Flutter and Dart programming.',
                videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
                duration: '26 min'
            },
            {
                id: 2,
                title: 'Widgets and Layouts',
                description: 'Master Flutter widgets and layout systems.',
                videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
                duration: '32 min'
            },
            {
                id: 3,
                title: 'State Management',
                description: 'Learn state management in Flutter applications.',
                videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
                duration: '28 min'
            },
            {
                id: 4,
                title: 'APIs and Networking',
                description: 'Integrate APIs and handle networking in Flutter.',
                videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
                duration: '30 min'
            }
        ]
    },
    {
        id: 12,
        title: 'Cybersecurity Fundamentals',
        description: 'Learn essential cybersecurity concepts and protect systems from threats.',
        instructor: 'Dr. Robert Martinez',
        duration: '7 weeks',
        rating: '4.7',
        icon: '🔒',
        lessons: [
            {
                id: 1,
                title: 'Security Basics',
                description: 'Introduction to cybersecurity concepts and threats.',
                videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
                duration: '24 min'
            },
            {
                id: 2,
                title: 'Cryptography',
                description: 'Learn encryption and cryptographic algorithms.',
                videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
                duration: '32 min'
            },
            {
                id: 3,
                title: 'Network Security',
                description: 'Understand network security and firewall management.',
                videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
                duration: '28 min'
            },
            {
                id: 4,
                title: 'Ethical Hacking',
                description: 'Learn ethical hacking and penetration testing basics.',
                videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
                duration: '35 min'
            }
        ]
    },
    {
        id: 13,
        title: 'Full Stack Web Development',
        description: 'Complete guide to becoming a full-stack developer with modern tools and frameworks.',
        instructor: 'James Patterson',
        duration: '14 weeks',
        rating: '4.9',
        icon: '🚀',
        lessons: [
            {
                id: 1,
                title: 'Frontend Fundamentals',
                description: 'Learn HTML, CSS, and JavaScript for frontend development.',
                videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
                duration: '30 min'
            },
            {
                id: 2,
                title: 'React and State Management',
                description: 'Master React and Redux for state management.',
                videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
                duration: '35 min'
            },
            {
                id: 3,
                title: 'Backend with Node.js',
                description: 'Learn Node.js and Express for backend development.',
                videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
                duration: '32 min'
            },
            {
                id: 4,
                title: 'Databases',
                description: 'Master MongoDB and SQL databases.',
                videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
                duration: '28 min'
            },
            {
                id: 5,
                title: 'Deployment and DevOps',
                description: 'Learn deployment strategies and DevOps practices.',
                videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
                duration: '26 min'
            }
        ]
    }
];
