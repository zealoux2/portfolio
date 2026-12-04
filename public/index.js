/* Portfolio phone: Alpine component */
document.addEventListener("alpine:init", () => {
    const ICON = {
        user: "M12 12a4 4 0 100-8 4 4 0 000 8zm0 2c-4 0-8 2-8 5v1h16v-1c0-3-4-5-8-5z",
        folder: "M3 6a2 2 0 012-2h4l2 2h8a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2z",
        bolt: "M13 2L4 14h6l-1 8 9-12h-6z",
        spark: "M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4z",
        brief: "M9 4h6v2h5v13H4V6h5zm1.5 1.5V6h3v-.5z",
        doc: "M6 2h8l5 5v15H6zm7 1.5V8h4.5z",
        chat: "M4 4h16v12H8l-4 4z",
        mail: "M2 5h20v2l-10 7L2 7zm0 4l10 7 10-7v10H2z",
        code: "M8 7l-5 5 5 5 1.4-1.4L5.8 12l3.6-3.6zm8 0l-1.4 1.4 3.6 3.6-3.6 3.6L16 17l5-5z",
        cam: "M7 3h10a4 4 0 014 4v10a4 4 0 01-4 4H7a4 4 0 01-4-4V7a4 4 0 014-4zm5 5a4 4 0 100 8 4 4 0 000-8z",
        plus: "M11 4h2v7h7v2h-7v7h-2v-7H4v-2h7z",
        whatsapp: "M12.04 2C6.51 2 2 6.51 2 12.04c0 1.96.57 3.87 1.65 5.51L2 22l4.6-1.61a10 10 0 1 0 5.44-18.39zm0 18.3a8.27 8.27 0 0 1-4.22-1.16l-.3-.18-2.73.96.96-2.66-.2-.31a8.27 8.27 0 1 1 6.49 3.35zm4.54-6.2c-.25-.13-1.47-.73-1.7-.81-.23-.08-.4-.13-.56.13-.17.25-.64.81-.79.98-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.02-1.24-.75-.67-1.25-1.49-1.4-1.74-.14-.25-.01-.39.11-.52.11-.11.25-.29.37-.43.12-.15.16-.25.25-.42.08-.17.04-.32-.02-.45-.06-.12-.56-1.35-.77-1.85-.2-.49-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.32-.23.25-.88.86-.88 2.09s.9 2.43 1.03 2.6c.12.17 1.77 2.7 4.29 3.79.6.26 1.07.42 1.44.54.6.19 1.14.16 1.57.1.48-.07 1.47-.6 1.68-1.19.21-.59.21-1.1.15-1.2-.06-.11-.23-.17-.48-.29z",
        call: "M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.56 3.57.56a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.24.2 2.45.56 3.57a1 1 0 0 1-.25 1.02l-2.19 2.2z",
        message: "M12 3C6.48 3 2 6.58 2 11c0 2.25 1.13 4.28 3 5.67V21l4.1-2.05c.93.26 1.91.4 2.9.4 5.52 0 10-3.58 10-8s-4.48-8.35-10-8.35z",
    };
    const G = (a, b) => `linear-gradient(${a},${b})`;

    /* ---- Content: replace with database data later ---- */
    const content = {
        about: {
            type: "profile",
            label: "About",
            ic: ICON.user,
            bg: G("#8ea0b8", "#4b5870"),
            title: "Nwuba Princewill K.",
            intro: "Developer · Creative Thinker · Problem Solver",
            cards: [
                {
                    t: "Hey, I’m Princewill.",
                    d: "A self-taught software developer passionate about building modern, functional, and user-focused digital experiences. My journey into technology started with curiosity and a desire to understand how things work, which gradually grew into a passion for turning ideas into practical applications..",
                },
                {
                    t: "A little about me",
                    d: "I primarily work with PHP and Laravel, building web applications, developing backend systems, integrating APIs, and creating responsive user interfaces. Through hands-on projects, I've explored different areas of software development, from multin-tenant SAAS projects to business management systems and mobile application development. I'm also expanding my knowledge of Artificial Intelligence and emerging technologies.",
                },
                {
                    t: "What drives me",
                    d: "I believe in continuous learning, solving real-world problems, and building products that are not only functional but also meaningful. Every project is an opportunity to improve, explore new ideas, and push my abilities further.",
                },
            ],
        },

        projects: {
            type: "projects",
            label: "Projects",
            ic: ICON.folder,
            bg: G("#ffb23f", "#ff7a18"),
            kicker: "My work",
            title: "Selected Projects",
            intro: "A collection of applications, platforms, and integrations I've built and explored.",

            cards: [
                {
                    n: "01",
                    tag: "Social Networking Platform",
                    t: "NearMe",
                    d: "A location-based social networking web application that connects people within their surrounding communities. Users can discover nearby people, share experiences, and interact with their local environment.",
                    bg: G("#7a3ff0", "#e05bd0"),
                    href: "https://github.com/zealoux2/NearMe",
                },
                {
                    n: "02",
                    tag: "Multi-Tenant SaaS Platform",
                    t: "BizPromptBar",
                    d: "A bar management and QR ordering platform that enables business owners to manage products, menus, prices, staff, and tables. Customers can scan QR codes to browse digital menus and place orders.",
                    bg: G("#1c6ff0", "#25c8e8"),
                    href: "https://github.com/zealoux2/Bizpromptbar",
                },
                {
                    n: "03",
                    tag: "Mobile Application",
                    t: "BizPromptBar Staff",
                    d: "A companion mobile application for BizPromptBar staff, connected through a Laravel-powered API. It allows employees to access business operations and manage assigned workflows from their mobile devices.",
                    bg: G("#12a878", "#39d6a0"),
                    href: "https://github.com/zealoux2/BizpromtStaffMobileApp",
                },
                {
                    n: "04",
                    tag: "Financial Technology",
                    t: "Online Banking Platform",
                    d: "A digital banking application featuring account management, internal and external transfers, transaction history, beneficiary management, and deposit services, alongside administrative financial management functionality.",
                    bg: G("#1455b8", "#36a5f5"),
                    href: "#",
                },
                {
                    n: "05",
                    tag: "API Integration",
                    t: "Golden Loft Casino",
                    d: "An integration project involving the HotFon Game API, connecting an external gaming provider with an existing casino platform to enable communication between both systems.",
                    bg: G("#f5a300", "#ff5a5a"),
                    href: "#",
                },
                {
                    n: "06",
                    tag: "Business Management System",
                    t: "Car Wash Management System",
                    d: "A web-based management solution designed to streamline car wash business operations and support day-to-day service management.",
                    bg: G("#34495e", "#7189a8"),
                    href: "#",
                },
            ],
        },

        skills: {
            type: "accordion", label: "Skills", ic: ICON.bolt, bg: G("#ffe14d", "#f5a300"),
            kicker: "Technologies", title: "My Toolbox", intro: "Tap a category to see what’s inside.",
            groups: [
                {
                    e: "⚙️", t: "Backend Development", d: "Server logic, APIs & databases",
                    items: ["PHP", "Laravel", "REST API Development", "API Integration", "MySQL", "Database Design", "Authentication & Authorization", "Backend System Development"],
                },
                {
                    e: "🎨", t: "Frontend Development", d: "Interfaces that look good everywhere",
                    items: ["HTML5", "CSS3", "JavaScript", "Tailwind CSS", "Alpine.js", "Livewire", "Responsive Web Design"],
                },
                {
                    e: "📱", t: "Mobile Development", d: "Apps for Android & iOS",
                    items: ["Flutter", "Dart", "Laravel API Integration", "Mobile App Development"],
                },
                {
                    e: "🧰", t: "Tools & Technologies", d: "What I build and ship with",
                    items: ["Git & GitHub", "Composer", "Laravel Herd", "TablePlus", "Filament", "VS Code"],
                },
                {
                    e: "✨", t: "Other Skills", d: "Beyond the code",
                    items: ["AI-Assisted Development", "AI & Machine Learning Fundamentals", "UI/UX Implementation", "Software Debugging", "Problem Solving", "Technical Research", "SaaS Development"],
                },
            ],
        },
        services: {
            type: "list",
            label: "Services",
            ic: ICON.spark,
            bg: G("#c58cff", "#7a3ff0"),
            kicker: "What I do",
            title: "Services I Offer",
            intro: "Work I take on for clients and teams.",

            cards: [
                {
                    e: "💻",
                    t: "Web Application Development",
                    d: "Building modern, responsive, and functional web applications tailored to business needs."
                },
                {
                    e: "⚙️",
                    t: "Backend Development",
                    d: "Developing secure backend systems, business logic, database structures, and application functionality."
                },
                {
                    e: "🌐",
                    t: "Custom Website Development",
                    d: "Creating professional websites for businesses, brands, and individuals."
                },
                {
                    e: "🔗",
                    t: "API Development & Integration",
                    d: "Building REST APIs and connecting applications to third-party services."
                },
                {
                    e: "🚀",
                    t: "SaaS Development",
                    d: "Developing scalable software solutions, multi-tenant platforms, and subscription-based applications."
                },
                {
                    e: "🗄️",
                    t: "Database Design & Management",
                    d: "Designing, structuring, and managing relational databases using MySQL."
                },
                {
                    e: "📊",
                    t: "Admin Dashboard Development",
                    d: "Building functional management dashboards, administrative panels, and business management systems."
                },
                {
                    e: "🛠️",
                    t: "Website Maintenance & Bug Fixing",
                    d: "Troubleshooting issues, improving existing applications, and maintaining website functionality."
                },
                {
                    e: "📱",
                    t: "Responsive UI Development",
                    d: "Turning designs into clean, responsive interfaces that work across desktop, tablet, and mobile devices."
                },
                {
                    e: "📲",
                    t: "Mobile Application Development",
                    d: "Building cross-platform mobile applications using Flutter."
                }
            ]
            ,
        },

        experience: {
            type: "timeline",
            label: "Experience",
            ic: ICON.brief,
            bg: G("#4aa3ff", "#1c6ff0"),
            kicker: "My journey",
            title: "Learning & Building",
            intro: "My development journey, practical experience, and the technologies I'm working with.",

            cards: [
                {
                    tag: "Ongoing",
                    t: "Full-Stack Web Development",
                    d: "Building dynamic web applications using PHP and Laravel. Developing frontend interfaces and backend functionality with Livewire, Alpine.js, JavaScript, and Tailwind CSS."
                },
                {
                    tag: "Ongoing",
                    t: "Backend & Database Development",
                    d: "Designing and managing MySQL databases, implementing authentication, authorization, and application logic. Developing REST APIs and integrating third-party APIs and external services into web applications."
                },
                {
                    tag: "Ongoing",
                    t: "SaaS Application Development",
                    d: "Developing multi-tenant business management platforms and systems for product, staff, and business management. Building Laravel-powered APIs and integrating them with mobile applications."
                },
                {
                    tag: "Ongoing",
                    t: "Financial Application Development",
                    d: "Developing an online banking platform featuring account management, fund transfers, deposits, and transaction history. Implementing administrative workflows, financial transaction management, and responsive banking interfaces."
                },
                {
                    tag: "Ongoing",
                    t: "Frontend Development",
                    d: "Creating modern, responsive user interfaces and translating design concepts into functional web experiences. Improving usability and user experience across desktop, tablet, and mobile devices."
                },
                {
                    tag: "Exploring",
                    t: "Mobile & AI Technology",
                    d: "Exploring cross-platform mobile development with Flutter and Dart while expanding my knowledge of Artificial Intelligence, Machine Learning, and Generative AI. Using AI-assisted development tools to improve productivity and problem-solving."
                }
            ],
        },

        resume: {
            type: "resume",
            label: "Resume",
            ic: ICON.doc,
            bg: G("#ff6b6b", "#d62d3a"),
            title: "My Resume",
            intro: "Get a copy of my professional resume.",
            href: "/resume.pdf",
        },

        // contact: {
        //     type: "links",
        //     label: "Contact",
        //     ic: ICON.chat,
        //     bg: G("#5ee47a", "#12b34a"),
        //     kicker: "Let’s connect",
        //     title: "Have an idea?",
        //     intro: "Let’s discuss how we can work together.",
        //     cards: [
        //         { e: "✉️", t: "Email Me", d: "hello@example.com", href: "mailto:hello@example.com" },
        //         { e: "💼", t: "LinkedIn", d: "Connect professionally", href: "https://www.linkedin.com/" },
        //         { e: "⌘", t: "GitHub", d: "Explore my code", href: "https://github.com/" },
        //         { e: "💬", t: "WhatsApp", d: "Let’s have a conversation", href: "https://wa.me/000000000000" },
        //     ],
        // },
    };

    const link = (id, label, bg, extra) => ({ id, label, bg, ...extra });
    const GH = link("github", "GitHub", G("#444", "#111"), { ic: ICON.code, href: "https://github.com/zealoux2" });
    const LI = link("linkedin", "LinkedIn", G("#2f8fe0", "#0a66c2"), {
        txt: "in",
        href: "https://www.linkedin.com/",
    });
    const MAIL = link("mail", "Mail", G("#4aa3ff", "#1c6ff0"), {
        ic: ICON.mail,
        href: "mailto:nwubaprincewill09@gmail.com",
    });
    const WHATSAPP = link("whatsapp", "WhatsApp", G("#25d366", "#128c7e"), {
        ic: ICON.whatsapp,
        href: "https://wa.me/2348069245538",
    });
    const CALL = link("call", "Call", G("#5ee47a", "#12b34a"), {
        ic: ICON.call,
        href: "tel:+2348069245538",
    });
    const MESSAGE = link("message", "Messages", G("#5ee47a", "#12b34a"), {
        ic: ICON.message,
        href: "sms:+2348069245538",
    });
    const IG = link("instagram", "Instagram", G("#ffb347", "#c13584"), {
        ic: ICON.cam,
        href: "https://www.instagram.com/",
    });

    Alpine.data("portfolioPhone", () => ({
        currentScreen: "lock",
        activeApp: null,
        notificationsVisible: true,
        torch: false,
        confirmLink: null,
        welcome: false,
        welcomeStep: "intro",
        clockTime: "",
        statusTime: "",
        lockDate: "",
        weekday: "",
        dayNum: "",
        ox: 196,
        oy: 600,
        sx: 0,
        sy: 0,
        timer: null,
        content,

        notifications: [
            {
                ic: "⌘",
                bg: "#111",
                title: "GitHub",
                time: "1h ago",
                body: "New project available. Explore my latest development work.",
            },
        ],

        /* Every home-screen icon: opens an app window or an external link */
        apps: [
            ...["about", "projects", "skills", "services", "experience", "resume"].map((id) => ({
                id,
                label: content[id].label,
                bg: content[id].bg,
                ic: content[id].ic,
            })),
            GH,
            LI,
            IG,
            MAIL,
            WHATSAPP,
            CALL,
            MESSAGE
        ],
        dock: [CALL, MESSAGE, MAIL, WHATSAPP],

        get app() {
            return this.content[this.activeApp] || { cards: [] };
        },

        init() {
            this.updateClock();
            this.fit();
            this.timer = setInterval(() => this.updateClock(), 1000);
            setTimeout(() => (this.welcome = true), 700);
        },

        fit() {
            const r = document.documentElement.style;
            r.setProperty("--s", innerWidth <= 520 ? 1 : Math.min(1, (innerHeight - 24) / 876));
            const t = document.createElement("div");
            t.style.cssText =
                "position:fixed;padding-top:env(safe-area-inset-top);padding-bottom:env(safe-area-inset-bottom)";
            document.body.appendChild(t);
            const cs = getComputedStyle(t);
            r.setProperty("--sat", cs.paddingTop);
            r.setProperty("--sab", cs.paddingBottom);
            t.remove();
        },

        updateClock() {
            const n = new Date(),
                f = { hour: "2-digit", minute: "2-digit", hour12: false };
            this.clockTime = n.toLocaleTimeString("en-GB", f);
            this.statusTime = this.clockTime;
            this.lockDate = n
                .toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" })
                .replace(",", "");
            this.weekday = n.toLocaleDateString("en-US", { weekday: "long" });
            this.dayNum = n.getDate();
        },

        unlock() {
            if (this.currentScreen === "lock") this.currentScreen = "home";
        },

        /* Back to the lock screen (like pressing the side button) */
        lock() {
            this.confirmLink = null;
            this.activeApp = null;
            this.notificationsVisible = true;
            this.currentScreen = "lock";
        },

        closeWelcome() {
            this.welcome = false;
            setTimeout(() => (this.welcomeStep = "intro"), 400);
        },

        /* Close the popup, then open the contact link (web links still get the leave-site confirmation) */
        reach(url, label) {
            this.closeWelcome();
            this.askLink(url, label);
        },

        clearNotifications() {
            this.notificationsVisible = false;
        },

        /* Tap on an icon: open an app (zooming out of that icon) or follow its link */
        tap(a, ev) {
            if (a.href) return this.askLink(a.href, a.label);
            this.openApp(a.open || a.id, ev);
        },

        /* Ask before leaving the site. mailto: and other non-web links open directly */
        askLink(url, label) {
            const web = /^https?:\/\//i.test(url);
            const kind = url.startsWith("tel:") ? "call" : url.startsWith("sms:") ? "sms" : web ? "web" : "direct";
            if (kind === "direct") { window.location.href = url; return; }

            const host = web ? new URL(url).hostname.replace(/^www\./, "") : "";
            const num = url.replace(/^(tel|sms):/, "");
            const text = {
                web: { title: `Open ${label}?`, body: `You’re about to leave this portfolio and visit ${host}.`, action: "Open" },
                call: { title: `Call ${num}?`, body: "Your phone will start a call to this number.", action: "Call" },
                sms: { title: "Send a message?", body: `Your messaging app will open a new message to ${num}.`, action: "Message" },
            }[kind];

            this.confirmLink = { url, label, host, kind, ...text };
        },

        goExternal() {
            const { url, kind } = this.confirmLink;
            this.confirmLink = null;
            if (kind === "web") window.open(url, "_blank", "noopener");
            else window.location.href = url;   // tel: and sms: hand over to the phone
        },

        openApp(id, ev) {
            const screen = document.querySelector(".screen"),
                sr = screen.getBoundingClientRect();
            const k = sr.width / screen.offsetWidth || 1;
            if (ev && ev.currentTarget) {
                const r = ev.currentTarget.getBoundingClientRect();
                this.ox = (r.left + r.width / 2 - sr.left) / k;
                this.oy = (r.top + r.height / 2 - sr.top) / k;
            }
            this.activeApp = id;
            this.currentScreen = "app";
            this.$nextTick(() => {
                const b = document.querySelector(".sheet .stack");
                if (b) b.scrollTop = 0;
            });
        },

        goHome() {
            this.currentScreen = "home";
            setTimeout(() => {
                if (this.currentScreen === "home") this.activeApp = null;
            }, 550);
        },

        /* Swipe up to unlock / go home; swipe down from the top edge closes an app */
        down(e) {
            this.sx = e.clientX;
            this.sy = e.clientY;
        },
        up(e) {
            const rect = e.currentTarget.getBoundingClientRect();
            const dy = this.sy - e.clientY,
                dx = Math.abs(this.sx - e.clientX);
            if (dx > Math.abs(dy)) return;
            if (this.welcome) return;
            if (this.currentScreen === "lock" && dy > 50 && !e.target.closest(".stack")) this.unlock();
            else if (this.currentScreen === "app" && dy > 60 && this.sy > rect.bottom - 170) this.goHome();
            else if (this.currentScreen === "app" && dy < -90 && this.sy < rect.top + 140) this.goHome();
        },
        cancel() {
            this.sy = 0;
        },

        destroy() {
            clearInterval(this.timer);
        },
    }));
});