<!doctype html>
<html lang="en">

<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
    <meta name="theme-color" content="#1a0d2e" />
    <meta name="description" content="Personal portfolio, projects and digital workspace." />
    <title>My Portfolio | Personal Space</title>

    <script src="https://kit.fontawesome.com/d6e23de10c.js" crossorigin="anonymous"></script>

    <link rel="stylesheet" href="style.css" />
    <script src="https://cdn.tailwindcss.com/3.4.17"></script>
    <script defer src="index.js"></script>
    <script defer src="https://cdn.jsdelivr.net/npm/alpinejs@3.14.1/dist/cdn.min.js"></script>
</head>

<body>
    <div x-data="portfolioPhone" x-init="init()" class="stage" @resize.window="fit()" @keydown.enter.window="unlock()"
        @keydown.arrow-up.window="unlock()">
        <main class="frame">
            <div class="island"></div>
            <button class="power" @click="lock()" aria-label="Lock screen"></button>

            <div class="screen" @pointerdown="down($event)" @pointerup="up($event)" @pointercancel="cancel()">

                <!-- ============ LOCK SCREEN ============ -->
                <section x-show="currentScreen === 'lock'" x-transition:leave="transition duration-500 ease-in"
                    x-transition:leave-start="opacity-100 translate-y-0"
                    x-transition:leave-end="opacity-0 -translate-y-16" class="layer">
                    <div class="wp wp-lock"></div>

                    <div class="sbar">
                        <span>Your Carrier</span>
                        <span class="flex items-center gap-2">
                            <svg viewBox="0 0 24 20" class="h-4 w-5" fill="currentColor">
                                <rect x="1" y="11" width="3.5" height="8" rx="1" />
                                <rect x="7" y="8" width="3.5" height="11" rx="1" />
                                <rect x="13" y="4" width="3.5" height="15" rx="1" />
                                <rect x="19" y="1" width="3.5" height="18" rx="1" />
                            </svg>
                            <svg viewBox="0 0 24 20" class="h-4 w-5" fill="none" stroke="currentColor"
                                stroke-width="2.5">
                                <path d="M2 7.5Q12 -1 22 7.5M5.5 11Q12 5 18.5 11M9 14.5Q12 12 15 14.5" />
                            </svg>
                            <span class="rounded-md bg-red-500/80 px-1.5 text-[13px] font-bold">18</span>
                        </span>
                    </div>

                    <div class="lock-head">
                        <p class="lock-date" x-text="lockDate"></p>
                        <h1 class="clock" x-text="clockTime"></h1>
                    </div>

                    <div class="notif-head">
                        <h2>Notification Centre</h2>
                        <button @click="clearNotifications()" aria-label="Clear notifications" class="circ glass"
                            style="width: 44px; height: 44px; font-size: 24px">
                            ×
                        </button>
                    </div>

                    <div class="stack">
                        <!-- <div class="notif glass dnd">
                            <div class="nicon glass" style="border-radius: 50%">☾</div>
                            <div class="min-w-0">
                                <strong class="block text-[15px]">While in Do Not Disturb</strong>
                                <p class="truncate text-[15px] text-white/80" style="margin: 0">
                                    Portfolio, GitHub, Mail +3 more
                                </p>
                            </div>
                        </div> -->

                        <template x-if="notificationsVisible">
                            <div>
                                <template x-for="n in notifications" :key="n.title">
                                    <div class="notif glass">
                                        <div class="nicon" :style="`background:${n.bg}`" x-text="n.ic"></div>
                                        <div class="min-w-0 flex-1">
                                            <div class="flex justify-between items-center gap-2">
                                                <strong class="text-[15px]" x-text="n.title"></strong>
                                                <span class="text-[13px] text-white/50" x-text="n.time"></span>
                                            </div>
                                            <p class="text-[14.5px] leading-snug text-white/80" style="margin: 0"
                                                x-text="n.body"></p>
                                        </div>
                                    </div>
                                </template>
                            </div>
                        </template>
                        <p x-show="!notificationsVisible" class="py-6 text-center text-sm text-white/60">
                            No other notifications
                        </p>
                    </div>

                    <div class="lock-controls">
                        <!-- Call -->
                        <button class="circ glass" @click="askLink('tel:+2348069245538', 'Call')" aria-label="Call">
                            <svg viewBox="0 0 24 24" width="26" fill="currentColor">
                                <path
                                    d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.56 3.57.56a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.24.2 2.45.56 3.57a1 1 0 0 1-.25 1.02l-2.19 2.2z" />
                            </svg>
                        </button>

                        <span class="flex items-center gap-2 text-[17px]">
                            <button @click="unlock()" class="unlock-btn">Swipe up to unlock</button>
                            <div class="indicator"></div>
                        </span>

                        <!-- Message -->
                        <button class="circ glass" @click="askLink('sms:+2348069245538', 'Message')"
                            aria-label="Send a message">
                            <svg viewBox="0 0 24 24" width="26" fill="currentColor">
                                <path
                                    d="M12 3C6.48 3 2 6.58 2 11c0 2.25 1.13 4.28 3 5.67V21l4.1-2.05c.93.26 1.91.4 2.9.4 5.52 0 10-3.58 10-8s-4.48-8.35-10-8.35z" />
                            </svg>
                        </button>
                    </div>

                </section>

                <!-- ============ HOME SCREEN ============ -->
                <section x-show="currentScreen !== 'lock'" x-cloak x-transition:enter="transition duration-500 ease-out"
                    x-transition:enter-start="opacity-0 scale-110" x-transition:enter-end="opacity-100 scale-100"
                    class="layer"
                    :style="currentScreen === 'app' ? 'transform:scale(.88) translateY(-12px);filter:brightness(.5) blur(3px);transition:.7s cubic-bezier(.22,1,.36,1)' : 'transition:.5s'">
                    <div class="wp wp-home"></div>

                    <div class="sbar">
                        <span x-text="statusTime"></span>
                        <span class="flex items-center gap-2">
                            <svg viewBox="0 0 24 20" class="h-4 w-5" fill="currentColor">
                                <rect x="1" y="11" width="3.5" height="8" rx="1" />
                                <rect x="7" y="8" width="3.5" height="11" rx="1" />
                                <rect x="13" y="4" width="3.5" height="15" rx="1" />
                                <rect x="19" y="1" width="3.5" height="18" rx="1" />
                            </svg>
                            <span class="rounded-md bg-white/90 px-1.5 text-[13px] font-bold text-black">18</span>
                        </span>
                    </div>

                    <div class="widgets">
                        <button class="widget flex gap-5 items-center glass" @click="openApp('about', $event)"
                            aria-label="About me">
                            <img src="pp.jpg" alt="Your Name" class="profile-photo" />


                            <div class="profile-text">
                                <small>Hi, I’m Princewill</small>
                                <h3>Fullstack Web Developer / AI Video Annotator</h3>
                                <p>I build clean web apps and help train AI with careful, accurate video labeling.</p>
                            </div>
                        </button>
                    </div>

                    <div class="grid4">
                        <template x-for="a in apps" :key="a.id">
                            <button class="app" @click="tap(a, $event)">
                                <span class="icon" :style="`fill:${a.bg}`">
                                    <template x-if="a.ic">
                                        <svg viewBox="0 0 24 24" fill-rule="evenodd">
                                            <path :d="a.ic" :style="`fill:${a.bg}`" />
                                        </svg>
                                    </template>
                                    <template x-if="!a.ic"><span x-text="a.txt"></span></template>
                                </span>
                                <span x-text="a.label"></span>
                            </button>
                        </template>
                    </div>

                    <button class="search glass" @click="openApp('projects', $event)">⌕ Search</button>

                    <button class="lock-btn glass" @click="lock()" aria-label="Lock screen">
                        <svg viewBox="0 0 24 24" width="18" fill="currentColor">
                            <path
                                d="M12 2a5 5 0 00-5 5v3H6a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2v-8a2 2 0 00-2-2h-1V7a5 5 0 00-5-5zm-3 8V7a3 3 0 016 0v3z" />
                        </svg>
                    </button>

                    <div class="dock glass">
                        <template x-for="a in dock" :key="a.id">
                            <button class="app" @click="tap(a, $event)" :aria-label="a.label">
                                <span class="icon" :style="`background:${a.bg}`">
                                    <template x-if="a.ic"><svg viewBox="0 0 24 24" fill-rule="evenodd">
                                            <path :d="a.ic" />
                                        </svg></template>
                                    <template x-if="!a.ic"><span x-text="a.txt"></span></template>
                                </span>
                            </button>
                        </template>
                    </div>
                    <div class="indicator"></div>
                </section>

                <!-- ============ APP WINDOW (zooms out of the tapped icon) ============ -->
                <section class="sheet" :class="{ open: currentScreen === 'app' }"
                    :style="`--ox:${ox}px;--oy:${oy}px;--fx:${fx};--fy:${fy}`">
                    <div class="layer">
                        <div class="wp wp-home"></div>
                        <div class="sbar"><span x-text="statusTime"></span><span></span></div>

                        <div class="sheet-top">
                            <button @click="goHome()" class="back glass">‹ Home</button>
                            <span class="text-[17px] font-semibold" x-text="app.label"></span>
                            <span style="width: 84px"></span>
                        </div>

                        <div class="stack">
                            <div class="body">
                                <!-- About -->
                                <template x-if="app.type === 'profile'">
                                    <div>
                                        <div class="bg-white p-2 rounded-full shadow-md mb-4"
                                            style="width: 120px; height: 120px;">
                                            <img src="pp.jpg" alt="Your Name"
                                                class="rounded-full h-28 w-28 object-cover" />
                                        </div>
                                        <div class="intro">
                                            <h2 x-text="app.title"></h2>
                                            <p x-text="app.intro"></p>
                                        </div>
                                        <template x-for="c in app.cards" :key="c.t">
                                            <div class="card glass">
                                                <div>
                                                    <strong x-text="c.t"></strong>
                                                    <p x-text="c.d"></p>
                                                </div>
                                            </div>
                                        </template>
                                    </div>
                                </template>

                                <!-- Projects -->
                                <template x-if="app.type === 'projects'">
                                    <div>
                                        <div class="intro">
                                            <small x-text="app.kicker"></small>
                                            <h2 x-text="app.title"></h2>
                                            <p x-text="app.intro"></p>
                                        </div>
                                        <template x-for="c in app.cards" :key="c.t">
                                            <a :href="c.href" @click.prevent="askLink(c.href, c.t)" class="pcard glass">
                                                <div class="pprev flex items-center justify-between">
                                                    <b x-text="c.n"></b>
                                                    <strong x-text="c.tag"></strong>
                                                </div>
                                                <div class="pinfo">
                                                    <h3 x-text="c.t"></h3>
                                                    <p x-text="c.d"></p>
                                                    <span>View Project ↗</span>
                                                </div>
                                            </a>
                                        </template>
                                    </div>
                                </template>

                                <!-- Skills + Services -->
                                <template x-if="app.type === 'accordion'">
                                    <div x-data="{ open: null }">
                                        <div class="intro">
                                            <small x-text="app.kicker"></small>
                                            <h2 x-text="app.title"></h2>
                                            <p x-text="app.intro"></p>
                                        </div>

                                        <template x-for="(g, i) in app.groups" :key="g.t">
                                            <div class="acc glass" :class="{ open: open === i }">
                                                <button class="acc-head" @click="open = open === i ? null : i"
                                                    :aria-expanded="open === i">
                                                    <span class="mini" x-text="g.e"></span>
                                                    <span class="min-w-0">
                                                        <strong x-text="g.t"></strong>
                                                        <span class="sub" x-text="g.d"></span>
                                                    </span>
                                                    <span class="chev">›</span>
                                                </button>

                                                <div class="acc-panel">
                                                    <div>
                                                        <ul class="acc-list">
                                                            <template x-for="(s, n) in g.items" :key="s">
                                                                <li :style="`--i:${n}`" x-text="s"></li>
                                                            </template>
                                                        </ul>
                                                    </div>
                                                </div>
                                            </div>
                                        </template>
                                    </div>
                                </template>


                                <!-- Services -->
                                <template x-if="app.type === 'list'">
                                    <div>
                                        <div class="intro">
                                            <small x-text="app.kicker"></small>
                                            <h2 x-text="app.title"></h2>
                                            <p x-text="app.intro"></p>
                                        </div>

                                        <template x-for="c in app.cards" :key="c.t">
                                            <div class="acc glass">
                                                <div class="acc-head">
                                                    <span class="mini" x-text="c.e"></span>

                                                    <span class="min-w-0">
                                                        <strong x-text="c.t"></strong>
                                                        <span class="sub" x-text="c.d"></span>
                                                    </span>
                                                </div>
                                            </div>
                                        </template>
                                    </div>
                                </template>


                                <!-- Experience -->
                                <template x-if="app.type === 'timeline'">
                                    <div>
                                        <div class="intro">
                                            <small x-text="app.kicker"></small>
                                            <h2 x-text="app.title"></h2>
                                            <p x-text="app.intro"></p>
                                        </div>
                                        <div class="timeline">
                                            <template x-for="c in app.cards" :key="c.t">
                                                <div class="tcard glass">
                                                    <small x-text="c.tag"></small>
                                                    <h3 x-text="c.t"></h3>
                                                    <p x-text="c.d"></p>
                                                </div>
                                            </template>
                                        </div>
                                    </div>
                                </template>

                                <!-- Resume -->
                                <template x-if="app.type === 'resume'">
                                    <div>
                                        <div class="intro">
                                            <h2 x-text="app.title"></h2>
                                            <p x-text="app.intro"></p>
                                        </div>
                                        <div class="paper">
                                            <h2>Your Name</h2>
                                            <p>Developer &amp; Digital Creator</p>
                                            <i class="h"></i><i></i><i class="s"></i> <i class="h"></i><i></i><i></i><i
                                                class="s"></i>
                                        </div>
                                        <a :href="app.href" download class="cta">Download Resume ↓</a>
                                    </div>
                                </template>

                                <!-- Contact -->
                                <template x-if="app.type === 'links'">
                                    <div>
                                        <div class="intro">
                                            <small x-text="app.kicker"></small>
                                            <h2 x-text="app.title"></h2>
                                            <p x-text="app.intro"></p>
                                        </div>
                                        <template x-for="c in app.cards" :key="c.t">
                                            <a :href="c.href" @click.prevent="askLink(c.href, c.t)" target="_blank"
                                                rel="noopener noreferrer" class="card glass">
                                                <span class="mini" x-text="c.e"></span>
                                                <div class="min-w-0 flex-1">
                                                    <strong x-text="c.t"></strong>
                                                    <p x-text="c.d"></p>
                                                </div>
                                                <span class="text-2xl text-white/50">›</span>
                                            </a>
                                        </template>
                                    </div>
                                </template>
                            </div>
                        </div>
                        <button @click="goHome()" class="indicator" aria-label="Go home"></button>
                    </div>
                </section>

                <!-- Leaving-site confirmation -->
                <!-- Confirmation: web links, calls and messages -->
                <div class="confirm" :class="{ open: confirmLink }" @click.self="confirmLink = null">
                    <div class="confirm-box glass" role="alertdialog" aria-modal="true">
                        <h3 x-text="confirmLink?.title"></h3>
                        <p x-text="confirmLink?.body"></p>
                        <div class="confirm-btns">
                            <button @click="confirmLink = null">Cancel</button>
                            <button class="go" @click="goExternal()" x-text="confirmLink?.action"></button>
                        </div>
                    </div>
                </div>


                <!-- Welcome popup (shows on load / refresh) -->
                <div class="welcome" :class="{ open: welcome }">
                    <div class="welcome-box glass" role="dialog" aria-modal="true" aria-labelledby="welcome-title">
                        <button class="welcome-x" @click="closeWelcome()" aria-label="Close">×</button>
                        <div class="welcome-badge">👋</div>

                        <!-- View 1: welcome message -->
                        <template x-if="welcomeStep === 'intro'">
                            <div>
                                <h2 id="welcome-title">Thank you for visiting!</h2>
                                <p>
                                    I’m Princewill, a full-stack web developer. Take a look around my projects, skills
                                    and
                                    experience.
                                </p>
                                <p>Have an idea, a project, or just want to say hello? I’d love to hear from you.</p>
                                <div class="welcome-btns flex justify-between">
                                    <button class="go" @click="welcomeStep = 'reach'">Reach out</button>
                                    <button @click="closeWelcome()">Continue browsing</button>
                                </div>
                            </div>
                        </template>

                        <!-- View 2: ways to get in touch -->
                        <template x-if="welcomeStep === 'reach'">
                            <div>
                                <h2>How would you like to reach me?</h2>
                                <button class="reach-row" @click="reach('https://wa.me/2348069245538', 'WhatsApp')">
                                    <span><i
                                            class="fa-brands fa-whatsapp text-green-600"></i></span><b>WhatsApp</b><i>›</i>
                                </button>
                                <button class="reach-row" @click="reach('mailto:hello@example.com', 'Email')">
                                    <i class="fa-regular fa-envelope text-green-500"></i><b>Email</b><i>›</i>
                                </button>
                                <button class="reach-row" @click="reach('tel:+2348069245538', 'Call')">
                                    <span><i class="fa-solid fa-phone"></i></span><b>Call</b><i>›</i>
                                </button>
                                <div class="welcome-btns flex justify-between">
                                    <button @click="welcomeStep = 'intro'">‹ Back</button>
                                    <button @click="closeWelcome()">Close</button>
                                </div>
                            </div>
                        </template>
                    </div>
                </div>

            </div>
        </main>
        <div class="caption">Designed to explore · swipe up or click “Swipe up to unlock”</div>
    </div>
</body>

</html>