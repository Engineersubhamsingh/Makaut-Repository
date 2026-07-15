import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
  en: {
    translation: {
      common: {
        loading: "Loading...",
        error: "An error occurred",
        department: "Department",
        semester: "Semester",
        subject: "Subject",
        year: "Year",
        examType: "Exam Type",
        download: "Download",
        bookmark: "Bookmark",
        bookmarked: "Bookmarked",
        openPdf: "Open PDF",
        search: "Search",
        cancel: "Cancel",
        delete: "Delete",
        back: "Back",
        reset: "Reset",
        logout: "Logout",
        login: "Login",
        signup: "Sign Up",
        home: "Home",
        adminPortal: "Admin Portal",
        studentPortal: "Student Portal",
        previous: "Previous",
        next: "Next"
      },
      navbar: {
        title: "MAKAUT Repository",
        home: "Home",
        browse: "Browse Papers",
        departments: "Departments",
        library: "My Library",
        about: "About",
        login: "Login",
        signup: "Sign Up",
        textScale: "Text",
        zoomScale: "Zoom",
        profile: "My Profile",
        logout: "Logout"
      },
      footer: {
        tagline: "Previous-year question papers. Organized. Verified. Free for students.",
        navigate: "Navigate",
        portals: "Portals",
        support: "Support",
        contact: "Contact",
        privacy: "Privacy",
        guestAccess: "Guest Access",
        madeForStudents: "Made for MAKAUT students ❤️",
        rightsReserved: "MAKAUT Repository. All rights reserved.",
        designedWithCare: "Designed with care for students 💡"
      },
      hero: {
        title: "MAKAUT Repository",
        subtitle: "Find previous-year question papers organized by department, semester, and year. Fast downloads, clear categories — everything students need to revise with confidence.",
        explore: "Explore Papers",
        howItWorks: "How it works",
        verified: "Verified papers",
        fast: "Fast downloads",
        free: "Free for students"
      },
      stats: {
        title: "Repository at a Glance",
        subtitle: "A steadily growing registry of semesters, subjects and examination archives",
        departments: "Departments",
        papers: "Total Papers",
        subjects: "Subjects Available",
        semesters: "Semesters"
      },
      reasons: {
        title: "Why Use MAKAUT Repo?",
        subtitle: "Everything you need to succeed in your examinations, compiled in a single platform",
        reason1Title: "Fully Categorized",
        reason1Desc: "Browse comfortably by department, program, semester, and individual subject codes.",
        reason2Title: "1-Click Download",
        reason2Desc: "Instant PDF access with no redirects, paywalls, or premium tiers. Quick and straightforward.",
        reason3Title: "100% Free",
        reason3Desc: "Created by students, for students. Accessible and completely free forever.",
        reason4Title: "Verified Quality",
        reason4Desc: "All papers are checked for legible scans, complete questions, and year validation."
      },
      ready: {
        title: "Practice & Download PYQs. Understand Patterns. Score Higher in Exams.",
        subtitle: "Not just practice — download previous year question papers, revise offline, and focus on repeated questions.",
        step1: "Browse PYQs department-wise in seconds",
        step2: "Download papers semester & subject-wise",
        step3: "Practice questions that actually repeat in exams",
        videoTitle: "🎥 How to browse, download & use PYQs effectively"
      },
      browse: {
        title: "Browse Question Papers",
        subtitle: "Search and filter through the entire MAKAUT question paper catalog",
        placeholder: "Search by subject, code, title or year...",
        filterDept: "All Departments",
        filterSem: "All Semesters",
        filterYear: "All Years",
        filterExam: "All Exam Types",
        noPapers: "No question papers found matching your criteria.",
        totalFound: "Found {{count}} papers"
      },
      departmentsPage: {
        title: "Browse by Department",
        subtitle: "Choose a department to explore semesters, subjects and previous year question papers.",
        loading: "Loading departments...",
        failed: "Failed to load departments"
      },
      departmentDetail: {
        subtitle: "Select a semester to view available subjects and previous year question papers.",
        totalPapers: "Total Papers",
        browsePapers: "Browse Papers",
        semesterTitle: "Semester",
        subjectsCount: "Subjects",
        notAvailable: "Not available",
        viewSubjects: "View Subjects",
        tip: "Tip: If a semester shows Not available, that semester currently has no subjects in the repository."
      },
      subjectsPage: {
        title: "Subjects - Semester {{sem}}",
        subtitle: "Browse subjects in {{dept}} and view their papers.",
        noSubjects: "No subjects found for this semester.",
        viewPapers: "View Papers",
        papersCount: "papers"
      },
      papersPage: {
        title: "Question Papers",
        subtitle: "Previous year papers for {{subjectName}} ({{subjectCode}})",
        noPapers: "No papers uploaded for this subject yet."
      },
      library: {
        title: "My Library",
        subtitle: "Access your saved and bookmarked question papers offline and online",
        empty: "Your library is empty. Go browse and bookmark papers to see them here!",
        remove: "Remove"
      },
      loginPage: {
        title: "Welcome Back",
        subtitle: "Login to save bookmarks and download papers",
        email: "Email Address",
        password: "Password",
        roleStudent: "Login as Student",
        roleAdmin: "Login as Admin",
        noAccount: "Don't have an account?",
        signupNow: "Sign up now"
      },
      signupPage: {
        title: "Create Account",
        subtitle: "Join the repository to save bookmarks and review papers",
        fullName: "Full Name",
        email: "Email Address",
        password: "Password",
        roleStudent: "Signup as Student",
        roleAdmin: "Signup as Admin",
        alreadyAccount: "Already have an account?",
        loginNow: "Login now"
      },
      admin: {
        portalTitle: "MAKAUT Admin Portal",
        uploadPanel: "Upload Panel",
        studentSite: "Student site",
        uploadTitle: "Upload Question Paper",
        uploadSubtitle: "Publish new PDF paper into the repository catalog",
        dragDrop: "Click or drag to choose PDF file",
        fileLimit: "PDF documents up to 10MB",
        paperTitle: "Paper Title",
        titlePlaceholder: "e.g. Basics of Computing Semester I - 2022",
        subjectName: "Subject Name",
        subjectCode: "Subject Code",
        dept: "Department",
        semester: "Semester",
        examYear: "Exam Year",
        examType: "Exam Type",
        resetForm: "Reset Form",
        uploadButton: "Upload Paper",
        catalogTitle: "Paper Catalog Directory",
        catalogSubtitle: "Review uploads or delete papers directly",
        filterPlaceholder: "Filter by title/code...",
        fetching: "Fetching paper lists...",
        emptyDb: "No question papers listed in database.",
        successMsg: "✓ Question Paper Uploaded Successfully! Ready for next upload."
      },
      voiceSearch: {
        start: "Voice Search",
        listening: "Listening...",
        error: "Voice recognition failed. Try again.",
        unsupported: "Browser does not support voice search."
      },
      paperView: {
        loading: "Loading paper details...",
        errorTitle: "Error Loading Paper",
        notFound: "Paper not found in database.",
        goBack: "Go Back",
        readyTitle: "Your Paper is Ready",
        downloadBtn: "Download / View Now",
        saved: "Saved in Library",
        save: "Save to Library"
      }
    }
  },
  bn: {
    translation: {
      common: {
        loading: "লোড হচ্ছে...",
        error: "একটি ত্রুটি ঘটেছে",
        department: "বিভাগ",
        semester: "সেমিস্টার",
        subject: "বিষয়",
        year: "বছর",
        examType: "পরীক্ষার ধরণ",
        download: "ডাউনলোড",
        bookmark: "সংরক্ষণ করুন",
        bookmarked: "সংরক্ষিত",
        openPdf: "পিডিএফ খুলুন",
        search: "অনুসন্ধান",
        cancel: "বাতিল",
        delete: "মুছে ফেলুন",
        back: "ফিরে যান",
        reset: "পুনরায় সেট করুন",
        logout: "লগআউট",
        login: "লগইন",
        signup: "সাইন আপ",
        home: "হোম",
        adminPortal: "অ্যাডমিন পোর্টাল",
        studentPortal: "স্টুডেন্ট পোর্টাল",
        previous: "পূর্ববর্তী",
        next: "পরবর্তী"
      },
      navbar: {
        title: "ম্যাকাউট রিপোজিটরি",
        home: "হোম",
        browse: "প্রশ্নপত্র খুঁজুন",
        departments: "বিভাগসমূহ",
        library: "আমার লাইব্রেরি",
        about: "আমাদের সম্পর্কে",
        login: "লগইন",
        signup: "সাইন আপ",
        textScale: "টেক্সট",
        zoomScale: "জুম",
        profile: "আমার প্রোফাইল",
        logout: "লগআউট"
      },
      footer: {
        tagline: "পূর্ববর্তী বছরের প্রশ্নপত্র। সুসংগঠিত। যাচাইকৃত। শিক্ষার্থীদের জন্য সম্পূর্ণ ফ্রি।",
        navigate: "নেভিগেট",
        portals: "পোর্টালসমূহ",
        support: "সহায়তা",
        contact: "যোগাযোগ",
        privacy: "গোপনীয়তা",
        guestAccess: "গেস্ট অ্যাক্সেস",
        madeForStudents: "ম্যাকাউট শিক্ষার্থীদের জন্য তৈরি ❤️",
        rightsReserved: "ম্যাকাউট রিপোজিটরি। সর্বস্বত্ব সংরক্ষিত।",
        designedWithCare: "শিক্ষার্থীদের জন্য যত্ন সহকারে তৈরি 💡"
      },
      hero: {
        title: "ম্যাকাউট রিপোজিটরি",
        subtitle: "বিভাগ, সেমিস্টার এবং বছর অনুযায়ী পূর্ববর্তী বছরের প্রশ্নপত্রগুলি সহজেই খুঁজুন। দ্রুত ডাউনলোড এবং পরিষ্কার ক্যাটাগরি — শিক্ষার্থীদের আত্মবিশ্বাসের সাথে রিভিশন দেওয়ার সমস্ত সমাধান।",
        explore: "প্রশ্নপত্র খুঁজুন",
        howItWorks: "কিভাবে কাজ করে",
        verified: "যাচাইকৃত প্রশ্নপত্র",
        fast: "দ্রুত ডাউনলোড",
        free: "শিক্ষার্থীদের জন্য ফ্রি"
      },
      stats: {
        title: "এক নজরে রিপোজিটরি",
        subtitle: "সেমিস্টার, বিষয় এবং পরীক্ষার প্রশ্নপত্রের একটি ক্রমবর্ধমান সংগ্রহশালা",
        departments: "বিভাগসমূহ",
        papers: "মোট প্রশ্নপত্র",
        subjects: "উপলব্ধ বিষয়",
        semesters: "সেমিস্টার"
      },
      reasons: {
        title: "কেন ম্যাকাউট রিপোজিটরি ব্যবহার করবেন?",
        subtitle: "আপনার পরীক্ষায় সাফল্যের জন্য প্রয়োজনীয় সবকিছু, একটি প্ল্যাটফর্মে সংকলিত",
        reason1Title: "সম্পূর্ণ শ্রেণীবদ্ধ",
        reason1Desc: "বিভাগ, প্রোগ্রাম, সেমিস্টার এবং বিষয় কোড অনুযায়ী সহজেই ব্রাউজ করুন।",
        reason2Title: "১-ক্লিকে ডাউনলোড",
        reason2Desc: "কোন রিডাইরেক্ট বা পেওয়াল ছাড়াই তাত্ক্ষণিক পিডিএফ অ্যাক্সেস। দ্রুত এবং সহজ।",
        reason3Title: "১০০% ফ্রি",
        reason3Desc: "শিক্ষার্থীদের দ্বারা, শিক্ষার্থীদের জন্য তৈরি। সবার জন্য সম্পূর্ণ বিনামূল্যে এবং সর্বদা উন্মুক্ত।",
        reason4Title: "যাচাইকৃত মান",
        reason4Desc: "পরিষ্কার স্ক্যান, সম্পূর্ণ প্রশ্ন এবং সঠিক বছর যাচাইয়ের পরেই প্রশ্নপত্র আপলোড করা হয়।"
      },
      ready: {
        title: "PYQ প্র্যাকটিস ও ডাউনলোড করুন। প্রশ্নপত্র বুঝুন। পরীক্ষায় ভালো নম্বর পান।",
        subtitle: "শুধু প্র্যাকটিসই নয় — পূর্ববর্তী বছরের প্রশ্নপত্র ডাউনলোড করুন, অফলাইনে রিভাইস করুন এবং পরীক্ষায় কমন পড়া প্রশ্নে ফোকাস করুন।",
        step1: "সেকেন্ডের মধ্যে বিভাগ অনুযায়ী প্রশ্নপত্র খুঁজুন",
        step2: "সেমিস্টার এবং বিষয় অনুযায়ী প্রশ্নপত্র ডাউনলোড করুন",
        step3: "পরীক্ষায় বারবার আসা প্রশ্নগুলি প্র্যাকটিস করুন",
        videoTitle: "🎥 কীভাবে প্রশ্নপত্রগুলি খুঁজবেন, ডাউনলোড করবেন এবং কার্যকরভাবে ব্যবহার করবেন"
      },
      browse: {
        title: "প্রশ্নপত্র ব্রাউজ করুন",
        subtitle: "ম্যাকাউট প্রশ্নপত্রের পুরো ক্যাটালগ অনুসন্ধান এবং ফিল্টার করুন",
        placeholder: "বিষয়, কোড, শিরোনাম বা বছর দিয়ে খুঁজুন...",
        filterDept: "সমস্ত বিভাগ",
        filterSem: "সমস্ত সেমিস্টার",
        filterYear: "সমস্ত বছর",
        filterExam: "সমস্ত পরীক্ষার ধরণ",
        noPapers: "আপনার অনুসন্ধান অনুযায়ী কোনো প্রশ্নপত্র পাওয়া যায়নি।",
        totalFound: "{{count}}টি প্রশ্নপত্র পাওয়া গেছে"
      },
      departmentsPage: {
        title: "বিভাগ অনুযায়ী খুঁজুন",
        subtitle: "সেমিস্টার, বিষয় এবং পূর্ববর্তী বছরের প্রশ্নপত্রগুলি দেখতে একটি বিভাগ নির্বাচন করুন।",
        loading: "বিভাগসমূহ লোড হচ্ছে...",
        failed: "বিভাগসমূহ লোড করতে ব্যর্থ হয়েছে"
      },
      departmentDetail: {
        subtitle: "উপলব্ধ বিষয় এবং পূর্ববর্তী বছরের প্রশ্নপত্র দেখতে একটি সেমিস্টার নির্বাচন করুন।",
        totalPapers: "মোট প্রশ্নপত্র",
        browsePapers: "প্রশ্নপত্র খুঁজুন",
        semesterTitle: "সেমিস্টার",
        subjectsCount: "বিষয়",
        notAvailable: "উপলব্ধ নেই",
        viewSubjects: "বিষয়সমূহ দেখুন",
        tip: "পরামর্শ: যদি কোনো সেমিস্টার 'উপলব্ধ নেই' দেখায়, তবে সেই সেমিস্টারে বর্তমানে কোনো বিষয় আপলোড করা নেই।"
      },
      subjectsPage: {
        title: "{{sem}}ম সেমিস্টার - বিষয়সমূহ",
        subtitle: "{{dept}} বিভাগের বিষয়সমূহ এবং তাদের প্রশ্নপত্র দেখুন।",
        noSubjects: "এই সেমিস্টারের জন্য কোনো বিষয় পাওয়া যায়নি।",
        viewPapers: "প্রশ্নপত্র দেখুন",
        papersCount: "প্রশ্নপত্র"
      },
      papersPage: {
        title: "প্রশ্নপত্রসমূহ",
        subtitle: "{{subjectName}} ({{subjectCode}}) এর পূর্ববর্তী বছরের প্রশ্নপত্র",
        noPapers: "এই বিষয়ের জন্য এখনও কোনো প্রশ্নপত্র আপলোড করা হয়নি।"
      },
      library: {
        title: "আমার লাইব্রেরি",
        subtitle: "আপনার সংরক্ষিত প্রশ্নপত্রগুলি এখানে অফলাইন ও অনলাইনে অ্যাক্সেস করুন",
        empty: "আপনার লাইব্রেরি খালি। প্রশ্নপত্র সংরক্ষণ করতে ব্রাউজ করুন এবং বুকমার্ক করুন!",
        remove: "সরিয়ে দিন"
      },
      loginPage: {
        title: "স্বাগতম",
        subtitle: "বুকমার্ক সংরক্ষণ এবং প্রশ্নপত্র ডাউনলোড করতে লগইন করুন",
        email: "ইমেইল অ্যাড্রেস",
        password: "পাসওয়ার্ড",
        roleStudent: "ছাত্র হিসাবে লগইন করুন",
        roleAdmin: "অ্যাডমিন হিসাবে লগইন করুন",
        noAccount: "অ্যাকাউন্ট নেই?",
        signupNow: "এখনই সাইন আপ করুন"
      },
      signupPage: {
        title: "অ্যাকাউন্ট তৈরি করুন",
        subtitle: "বুকমার্ক সংরক্ষণ এবং প্রশ্নপত্র ডাউনলোড করতে যুক্ত হোন",
        fullName: "সম্পূর্ণ নাম",
        email: "ইমেইল অ্যাড্রেস",
        password: "পাসওয়ার্ড",
        roleStudent: "ছাত্র হিসাবে সাইন আপ করুন",
        roleAdmin: "অ্যাডমিন হিসাবে সাইন আপ করুন",
        alreadyAccount: "ইতিমধ্যে অ্যাকাউন্ট আছে?",
        loginNow: "এখনই লগইন করুন"
      },
      admin: {
        portalTitle: "ম্যাকাউট অ্যাডমিন পোর্টাল",
        uploadPanel: "আপলোড প্যানেল",
        studentSite: "স্টুডেন্ট সাইট",
        uploadTitle: "প্রশ্নপত্র আপলোড করুন",
        uploadSubtitle: "সংগ্রহশালায় নতুন পিডিএফ প্রশ্নপত্র প্রকাশ করুন",
        dragDrop: "পিডিএফ ফাইল নির্বাচন করতে এখানে ক্লিক করুন বা ড্র্যাগ করুন",
        fileLimit: "সর্বোচ্চ ১০ এমবি সাইজের পিডিএফ ডকুমেন্ট",
        paperTitle: "প্রশ্নপত্রের শিরোনাম",
        titlePlaceholder: "যেমন: Basics of Computing Semester I - 2022",
        subjectName: "বিষয়ের নাম",
        subjectCode: "বিষয় কোড",
        dept: "বিভাগ",
        semester: "সেমিস্টার",
        examYear: "পরীক্ষার বছর",
        examType: "পরীক্ষার ধরণ",
        resetForm: "ফর্ম রিসেট করুন",
        uploadButton: "প্রশ্নপত্র আপলোড করুন",
        catalogTitle: "প্রশ্নপত্র সংগ্রহ তালিকা",
        catalogSubtitle: "আপলোড করা প্রশ্নপত্র পর্যালোচনা করুন বা মুছে ফেলুন",
        filterPlaceholder: "শিরোনাম/কোড দিয়ে ফিল্টার করুন...",
        fetching: "প্রশ্নপত্র তালিকা লোড হচ্ছে...",
        emptyDb: "ডেটাবেসে কোনো প্রশ্নপত্র নেই।",
        successMsg: "✓ প্রশ্নপত্র সফলভাবে আপলোড করা হয়েছে! পরবর্তী আপলোডের জন্য প্রস্তুত।"
      },
      voiceSearch: {
        start: "ভয়েস সার্চ",
        listening: "শুনছি...",
        error: "ভয়েস সনাক্তকরণ ব্যর্থ হয়েছে। আবার চেষ্টা করুন।",
        unsupported: "ব্রাউজারটি ভয়েস সার্চ সমর্থন করে না।"
      },
      paperView: {
        loading: "প্রশ্নপত্রের বিবরণ লোড হচ্ছে...",
        errorTitle: "প্রশ্নপত্র লোড করতে ত্রুটি",
        notFound: "ডাটাবেসে প্রশ্নপত্রটি পাওয়া যায়নি।",
        goBack: "ফিরে যান",
        readyTitle: "আপনার প্রশ্নপত্র প্রস্তুত",
        downloadBtn: "ডাউনলোড / এখন দেখুন",
        saved: "লাইব্রেরিতে সংরক্ষিত",
        save: "লাইব্রেরিতে সংরক্ষণ করুন"
      }
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: localStorage.getItem("lang") || "en",
    fallbackLng: "en",
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
