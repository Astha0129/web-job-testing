// Mock Data

const mockJobs = [
    {
        id: 1,
        title: "Software Engineer - Frontend",
        company: "Google",
        logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Google_%22G%22_logo.svg/120px-Google_%22G%22_logo.svg.png",
        location: "Bangalore, India",
        type: "Full-time",
        experience: "0-2 Yrs",
        salary: "₹18L - ₹24L",
        tags: ["React", "JavaScript", "DSA"],
        postedAt: "2 days ago"
    },
    {
        id: 2,
        title: "SDE I (Backend)",
        company: "Amazon",
        logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Amazon_logo.svg/120px-Amazon_logo.svg.png",
        location: "Hyderabad, India",
        type: "Full-time",
        experience: "Fresher",
        salary: "Not Disclosed",
        tags: ["Java", "AWS", "System Design"],
        postedAt: "5 hours ago"
    },
    {
        id: 3,
        title: "Data Scientist",
        company: "Microsoft",
        logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Microsoft_logo.svg/120px-Microsoft_logo.svg.png",
        location: "Remote",
        type: "Full-time",
        experience: "1-3 Yrs",
        salary: "Competitive",
        tags: ["Python", "Machine Learning", "SQL"],
        postedAt: "1 day ago"
    },
    {
        id: 4,
        title: "Product Designer (UI/UX)",
        company: "Atlassian",
        logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/12/Atlassian_logo.svg/120px-Atlassian_logo.svg.png",
        location: "Pune, India",
        type: "Hybrid",
        experience: "2+ Yrs",
        salary: "₹15L - ₹20L",
        tags: ["Figma", "Interaction Design", "Prototyping"],
        postedAt: "3 days ago"
    }
];

const mockCompanies = [
    {
        id: "c1",
        name: "TCS (Tata Consultancy Services)",
        logo: "https://upload.wikimedia.org/wikipedia/commons/b/b1/Tata_Consultancy_Services_Logo.svg",
        category: "Service Based",
        hiringProcess: [
            { round: "Round 1", name: "TCS NQT (Aptitude + Coding)", duration: "180 Mins" },
            { round: "Round 2", name: "Technical Interview", duration: "45 Mins" },
            { round: "Round 3", name: "MR/HR Interview", duration: "30 Mins" }
        ],
        eligibility: "B.Tech/BE (All branches), 60% throughout academics",
        description: "TCS hires thousands of freshers every year via TCS NQT for Ninja and Digital profiles."
    },
    {
        id: "c2",
        name: "Amazon",
        logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Amazon_logo.svg/120px-Amazon_logo.svg.png",
        category: "Product Based",
        hiringProcess: [
            { round: "Round 1", name: "Online Assessment (2 Coding + CS Subjects)", duration: "90 Mins" },
            { round: "Round 2", name: "Technical Interview (DSA Focus)", duration: "60 Mins" },
            { round: "Round 3", name: "Technical + CS Fundamentals", duration: "60 Mins" },
            { round: "Round 4", name: "Bar Raiser / HR", duration: "60 Mins" }
        ],
        eligibility: "B.Tech/BE (CS/IT/Elex), 7+ CGPA",
        description: "Amazon expects strong problem solving and data structure skills."
    }
];

const dsaSheetsData = [
    {
        id: "sheet1",
        name: "Strivers A2Z DSA Sheet",
        author: "Raj Vikramaditya",
        total: 450,
        completed: 120,
        categories: [
            { name: "Arrays", count: 40, comp: 25 },
            { name: "Binary Search", count: 32, comp: 15 },
            { name: "Strings", count: 25, comp: 10 },
            { name: "Linked List", count: 35, comp: 5 }
        ]
    },
    {
        id: "sheet2",
        name: "Love Babbar DSA Cracker",
        author: "Love Babbar",
        total: 400,
        completed: 45,
        categories: [
            { name: "Arrays", count: 35, comp: 35 },
            { name: "Matrix", count: 10, comp: 10 },
            { name: "Strings", count: 43, comp: 0 }
        ]
    }
];

const prepData = {
    aptitude: [
        { topic: "Quantitative Aptitude", desc: "Time & Work, Speed Distance, Percentages", count: 120 },
        { topic: "Logical Reasoning", desc: "Blood Relations, Syllogism, Puzzles", count: 85 },
        { topic: "Verbal Ability", desc: "Reading Comprehension, Grammar", count: 90 }
    ],
    technical: [
        { topic: "DBMS", desc: "SQL, Normalization, ACID properties", count: "40 Notes" },
        { topic: "Operating Systems", desc: "Scheduling, Deadlocks, Memory Management", count: "35 Notes" },
        { topic: "Computer Networks", desc: "OSI Model, TCP/IP, Protocols", count: "30 Notes" },
        { topic: "OOPS", desc: "Inheritance, Polymorphism, Abstraction", count: "25 Notes" }
    ],
    hr: [
        { q: "Tell me about yourself.", category: "Introduction" },
        { q: "Why should we hire you?", category: "Conviction" },
        { q: "What are your strengths and weaknesses?", category: "Self-Awareness" },
        { q: "Where do you see yourself in 5 years?", category: "Vision" }
    ]
};
