const resources = [
    // --- Computer Science Foundations ---
    {
        title: "CS50: Introduction to Computer Science",
        description: "Harvard's legendary introduction to the intellectual enterprises of computer science and the art of programming.",
        type: "Course",
        category: "CS Foundations",
        link: "https://pll.harvard.edu/course/cs50-introduction-computer-science",
        youtube: "https://www.youtube.com/playlist?list=PLhQjrBD2T383f9scHRNYJkior2VvYjpSL",
        icon: "brain-circuit",
        gradient: "gradient-1"
    },
    {
        title: "Nand to Tetris",
        description: "Build a modern computer from first principles: from logic gates to an operating system.",
        type: "Course",
        category: "CS Foundations",
        link: "https://www.nand2tetris.org/",
        youtube: "https://www.youtube.com/watch?v=LqirVc5SlW0&list=PLrDd_kMiAuNmSb-CKWQqq9oBFN_KNMTaI",
        icon: "cpu",
        gradient: "gradient-2"
    },
    {
        title: "Teach Yourself CS",
        description: "A path for self-taught engineers to master the subjects covered in a CS degree.",
        type: "Roadmap",
        category: "CS Foundations",
        link: "https://teachyourselfcs.com/",
        icon: "map",
        gradient: "gradient-3"
    },
    {
        title: "Frontend Developer Roadmap",
        description: "Step by step guide to becoming a modern frontend developer in 2025.",
        type: "Roadmap",
        category: "Roadmaps",
        link: "https://roadmap.sh/frontend",
        icon: "layout",
        gradient: "gradient-1"
    },
    {
        title: "Backend Developer Roadmap",
        description: "Step by step guide to becoming a modern backend developer in 2025.",
        type: "Roadmap",
        category: "Roadmaps",
        link: "https://roadmap.sh/backend",
        icon: "server",
        gradient: "gradient-2"
    },
    {
        title: "DevOps Roadmap",
        description: "Step by step guide for DevOps or SRE roles.",
        type: "Roadmap",
        category: "Roadmaps",
        link: "https://roadmap.sh/devops",
        icon: "settings",
        gradient: "gradient-3"
    },
    {
        title: "Full Stack Roadmap",
        description: "Guide to becoming a Full Stack Developer.",
        type: "Roadmap",
        category: "Roadmaps",
        link: "https://roadmap.sh/full-stack",
        icon: "layers",
        gradient: "gradient-1"
    },
    {
        title: "AI and Data Scientist Roadmap",
        description: "Roadmap for AI, Data Science and Machine Learning.",
        type: "Roadmap",
        category: "Roadmaps",
        link: "https://roadmap.sh/ai-data-scientist",
        icon: "brain-circuit",
        gradient: "gradient-2"
    },
    {
        title: "Python Roadmap",
        description: "Learn Python from scratch to advanced concepts.",
        type: "Roadmap",
        category: "Roadmaps",
        link: "https://roadmap.sh/python",
        icon: "code",
        gradient: "gradient-3"
    },
    {
        title: "Java Roadmap",
        description: "Roadmap for learning Java programming language.",
        type: "Roadmap",
        category: "Roadmaps",
        link: "https://roadmap.sh/java",
        icon: "coffee",
        gradient: "gradient-1"
    },
    {
        title: "C++ Roadmap",
        description: "Roadmap for learning C++ programming language.",
        type: "Roadmap",
        category: "Roadmaps",
        link: "https://roadmap.sh/cpp",
        icon: "file-code",
        gradient: "gradient-2"
    },
    {
        title: "Rust Roadmap",
        description: "Roadmap for learning Rust programming language.",
        type: "Roadmap",
        category: "Roadmaps",
        link: "https://roadmap.sh/rust",
        icon: "settings",
        gradient: "gradient-3"
    },
    {
        title: "Go Roadmap",
        description: "Roadmap for learning Go programming language.",
        type: "Roadmap",
        category: "Roadmaps",
        link: "https://roadmap.sh/golang",
        icon: "terminal",
        gradient: "gradient-1"
    },
    {
        title: "JavaScript Roadmap",
        description: "Roadmap for learning JavaScript programming language.",
        type: "Roadmap",
        category: "Roadmaps",
        link: "https://roadmap.sh/javascript",
        icon: "code-2",
        gradient: "gradient-2"
    },
    // --- Free PDF Resources ---
    {
        title: "Automate the Boring Stuff with Python",
        description: "Practical programming for total beginners. Free to read under Creative Commons.",
        type: "PDF",
        category: "Roadmaps",
        link: "https://automatetheboringstuff.com/",
        icon: "book",
        gradient: "gradient-1"
    },
    {
        title: "Think Java",
        description: "How to Think Like a Computer Scientist. Free open source textbook.",
        type: "PDF",
        category: "Roadmaps",
        link: "https://greenteapress.com/thinkjava6/thinkjava.pdf",
        icon: "book",
        gradient: "gradient-2"
    },
    {
        title: "C++ Notes for Professionals",
        description: "Compilation of notes and examples for C++ programming.",
        type: "PDF",
        category: "Roadmaps",
        link: "https://goalkicker.com/CPlusPlusBook/CPlusPlusNotesForProfessionals.pdf",
        icon: "book",
        gradient: "gradient-3"
    },
    {
        title: "The Rust Programming Language",
        description: "The official book on Rust, affectionately nicknamed 'The Book'.",
        type: "PDF",
        category: "Roadmaps",
        link: "https://doc.rust-lang.org/book/",
        icon: "book",
        gradient: "gradient-1"
    },
    {
        title: "An Introduction to Programming in Go",
        description: "A short, concise introduction to computer programming using the language Go.",
        type: "PDF",
        category: "Roadmaps",
        link: "https://www.golang-book.com/public/pdf/gobook.pdf",
        icon: "book",
        gradient: "gradient-2"
    },
    {
        title: "Eloquent JavaScript",
        description: "A modern introduction to programming. Available for free online.",
        type: "PDF",
        category: "Roadmaps",
        link: "https://eloquentjavascript.net/Eloquent_JavaScript.pdf",
        icon: "book",
        gradient: "gradient-3"
    },

    // --- Web Development ---
    {
        title: "The Odin Project",
        description: "A full stack curriculum is free and supported by a passionate open source community.",
        type: "Course",
        category: "Web Dev",
        link: "https://www.theodinproject.com/",
        icon: "globe",
        gradient: "gradient-1"
    },
    {
        title: "Full Stack Open",
        description: "Deep dive into modern web development with React, Redux, Node.js, MongoDB, GraphQL and TypeScript.",
        type: "Course",
        category: "Web Dev",
        link: "https://fullstackopen.com/en/",
        youtube: "https://www.youtube.com/watch?v=bMknfKXIFA8", // Intro video or related
        icon: "layers",
        gradient: "gradient-2"
    },
    {
        title: "MDN Web Docs",
        description: "Resources for developers, by developers. The official documentation for web standards.",
        type: "Docs",
        category: "Web Dev",
        link: "https://developer.mozilla.org/en-US/",
        youtube: "https://www.youtube.com/c/MozillaDeveloperNetwork",
        icon: "book-open",
        gradient: "gradient-3"
    },
    {
        title: "JavaScript.info",
        description: "The Modern JavaScript Tutorial. From the basics to advanced topics with simple, but detailed explanations.",
        type: "Docs",
        category: "Web Dev",
        link: "https://javascript.info/",
        icon: "code-2",
        gradient: "gradient-1"
    },

    // --- Backend & Systems ---
    {
        title: "Roadmap.sh",
        description: "Community driven roadmaps, articles and resources for developers.",
        type: "Roadmap",
        category: "Backend",
        link: "https://roadmap.sh/",
        youtube: "https://www.youtube.com/c/Roadmapsh",
        icon: "git-branch",
        gradient: "gradient-2"
    },
    {
        title: "System Design Primer",
        description: "Learn how to design large-scale systems. Prep for the system design interview.",
        type: "Guide",
        category: "Backend",
        link: "https://github.com/donnemartin/system-design-primer",
        youtube: "https://www.youtube.com/watch?v=i7twT3x5yv8", // System Design Interview - An Insider's Guide
        icon: "server",
        gradient: "gradient-3"
    },
    {
        title: "Go by Example",
        description: "A hands-on introduction to Go using annotated example programs.",
        type: "Docs",
        category: "Backend",
        link: "https://gobyexample.com/",
        youtube: "https://www.youtube.com/watch?v=YS4e4q9oBaU", // Golang Tutorial
        icon: "terminal",
        gradient: "gradient-1"
    },

    // --- Data Science & AI ---
    {
        title: "Fast.ai",
        description: "Making neural nets uncool again. Practical Deep Learning for Coders.",
        type: "Course",
        category: "AI/ML",
        link: "https://www.fast.ai/",
        youtube: "https://www.youtube.com/c/Fastai",
        icon: "bot",
        gradient: "gradient-2"
    },
    {
        title: "Kaggle Learn",
        description: "Practical data skills you can apply immediately: Python, Pandas, SQL, and Deep Learning.",
        type: "Course",
        category: "AI/ML",
        link: "https://www.kaggle.com/learn",
        youtube: "https://www.youtube.com/c/Kaggle",
        icon: "database",
        gradient: "gradient-3"
    },

    // --- Algorithms & Interview ---
    {
        title: "NeetCode",
        description: "A better way to prepare for coding interviews. Solutions to LeetCode problems.",
        type: "Practice",
        category: "Algorithms",
        link: "https://neetcode.io/",
        youtube: "https://www.youtube.com/c/NeetCode",
        icon: "code",
        gradient: "gradient-1"
    },
    {
        title: "Tech Interview Handbook",
        description: "Curated interview preparation materials for busy engineers.",
        type: "Guide",
        category: "Algorithms",
        link: "https://www.techinterviewhandbook.org/",
        icon: "briefcase",
        gradient: "gradient-2"
    },

    // --- Internal Notes (Simulated) ---
    {
        title: "Internal: Advanced Java Streams",
        description: "Private notes on Java 8+ Stream API, Collectors, and Parallel processing.",
        type: "PDF",
        category: "Notes",
        link: "#",
        icon: "file-text",
        gradient: "gradient-3"
    },
    {
        title: "Internal: React Performance Patterns",
        description: "Memoization, virtualization, and code-splitting strategies for our dashboard.",
        type: "PDF",
        category: "Notes",
        link: "#",
        icon: "file-code",
        gradient: "gradient-1"
    },
    {
        title: "Internal: AWS Architecture Diagrams",
        description: "Reference architecture for our microservices deployment on ECS.",
        type: "PDF",
        category: "Notes",
        link: "#",
        icon: "cloud",
        gradient: "gradient-2"
    },
    {
        title: "Internal: Security Best Practices",
        description: "OWASP checklist and internal auth protocols.",
        type: "PDF",
        category: "Notes",
        link: "#",
        icon: "shield",
        gradient: "gradient-3"
    },

    // --- More Resources ---
    {
        title: "Patterns.dev",
        description: "Free book on design patterns and component patterns for building powerful web apps.",
        type: "Book",
        category: "Web Dev",
        link: "https://www.patterns.dev/",
        icon: "layout",
        gradient: "gradient-1"
    },
    {
        title: "Refactoring.guru",
        description: "Interactive learning about Refactoring and Design Patterns.",
        type: "Guide",
        category: "CS Foundations",
        link: "https://refactoring.guru/",
        icon: "refresh-cw",
        gradient: "gradient-2"
    },
    {
        title: "Docker Curriculum",
        description: "A comprehensive tutorial on getting started with Docker.",
        type: "Guide",
        category: "DevOps",
        link: "https://docker-curriculum.com/",
        icon: "container",
        gradient: "gradient-3"
    },
    {
        title: "Kubernetes Basics",
        description: "Learn the basics of deploying applications on Kubernetes.",
        type: "Docs",
        category: "DevOps",
        link: "https://kubernetes.io/docs/tutorials/kubernetes-basics/",
        icon: "anchor",
        gradient: "gradient-1"
    },
    {
        title: "Rust Book",
        description: "The official book on the Rust programming language.",
        type: "Book",
        category: "Backend",
        link: "https://doc.rust-lang.org/book/",
        icon: "settings",
        gradient: "gradient-2"
    },
    {
        title: "Clean Code Notes",
        description: "Summary of Robert C. Martin's Clean Code principles.",
        type: "PDF",
        category: "Notes",
        link: "#",
        icon: "check-circle",
        gradient: "gradient-3"
    },
    {
        title: "Git Pro Book",
        description: "Everything you need to know about Git.",
        type: "Book",
        category: "DevOps",
        link: "https://git-scm.com/book/en/v2",
        icon: "git-commit",
        gradient: "gradient-1"
    },

    // --- Programming Languages ---
    {
        title: "Python 3 Docs",
        description: "Official documentation for Python 3. The best place to learn the language details.",
        type: "Docs",
        category: "Languages",
        link: "https://docs.python.org/3/",
        youtube: "https://www.youtube.com/watch?v=_uQrJ0TkZlc", // Programming with Mosh
        icon: "code",
        gradient: "gradient-2"
    },
    {
        title: "Java: The Complete Reference",
        description: "Comprehensive guide to the Java language.",
        type: "Book",
        category: "Languages",
        link: "https://docs.oracle.com/en/java/",
        youtube: "https://www.youtube.com/watch?v=eIrMbAQSU34", // Java Tutorial for Beginners
        icon: "coffee",
        gradient: "gradient-3"
    },
    {
        title: "C++ Reference",
        description: "The complete reference for C++ standard library and language features.",
        type: "Docs",
        category: "Languages",
        link: "https://en.cppreference.com/w/",
        youtube: "https://www.youtube.com/watch?v=vLnPwxZdW4Y", // C++ Tutorial for Beginners
        icon: "file-code",
        gradient: "gradient-1"
    },
    {
        title: "Rust Programming Language",
        description: "The 'Book' - the best way to learn Rust from scratch.",
        type: "Book",
        category: "Languages",
        link: "https://doc.rust-lang.org/book/",
        youtube: "https://www.youtube.com/watch?v=MsocPEZBd-M", // Rust Crash Course
        icon: "settings",
        gradient: "gradient-2"
    },

    // --- Interview Prep: Coding Rounds ---
    {
        title: "LeetCode",
        description: "The gold standard for coding interview preparation. 2500+ questions.",
        type: "Practice",
        category: "Interview",
        link: "https://leetcode.com/",
        youtube: "https://www.youtube.com/c/NeetCode",
        icon: "code-2",
        gradient: "gradient-3"
    },
    {
        title: "HackerRank",
        description: "Practice coding, prepare for interviews, and get hired.",
        type: "Practice",
        category: "Interview",
        link: "https://www.hackerrank.com/",
        icon: "terminal",
        gradient: "gradient-1"
    },

    // --- Interview Prep: Technical Rounds ---
    {
        title: "System Design Interview",
        description: "Grokking the System Design Interview. Essential for senior roles.",
        type: "Guide",
        category: "Interview",
        link: "https://github.com/donnemartin/system-design-primer",
        youtube: "https://www.youtube.com/watch?v=bUHFg8CZFws", // System Design Introduction
        icon: "server",
        gradient: "gradient-2"
    },
    {
        title: "OS & DBMS Notes",
        description: "Quick revision notes for Operating Systems and Database Management Systems.",
        type: "PDF",
        category: "Interview",
        link: "#",
        icon: "database",
        gradient: "gradient-3"
    },

    // --- Interview Prep: HR/Non-Technical ---
    {
        title: "Behavioral Interview Guide",
        description: "Master the STAR method (Situation, Task, Action, Result) for behavioral questions.",
        type: "Guide",
        category: "Interview",
        link: "https://www.indeed.com/career-advice/interviewing/star-interview-method",
        youtube: "https://www.youtube.com/watch?v=WrlF688hQWI", // Behavioral Interview Questions
        icon: "users",
        gradient: "gradient-1"
    },
    {
        title: "Mock Interview Practice",
        description: "Pramp - Free mock interviews with peers.",
        type: "Practice",
        category: "Interview",
        link: "https://www.pramp.com/",
        icon: "mic",
        gradient: "gradient-2"
    }
];

// Export for use in script.js (if using modules) or global scope
if (typeof module !== 'undefined' && module.exports) {
    module.exports = resources;
} else {
    window.resources = resources;
}

