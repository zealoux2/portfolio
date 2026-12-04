
import Alpine from 'alpinejs';

window.Alpine = Alpine;

Alpine.data('portfolioPhone', () => ({

    /* =========================================
       APPLICATION STATE
    ========================================= */

    currentScreen: 'lock',

    activeApp: null,

    notificationsVisible: true,

    clockTime: '9:41',

    statusTime: '9:41',

    lockDate: '',

    touchStartY: 0,

    touchStartX: 0,

    clockInterval: null,


    /* =========================================
       INITIALIZATION
    ========================================= */

    init() {

        this.updateClock();

        this.clockInterval = window.setInterval(() => {
            this.updateClock();
        }, 1000);

    },


    /* =========================================
       LIVE CLOCK AND DATE
    ========================================= */

    updateClock() {

        const now = new Date();

        this.clockTime = now.toLocaleTimeString('en-GB', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: false
        });

        this.statusTime = now.toLocaleTimeString('en-GB', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: false
        });

        this.lockDate = now.toLocaleDateString('en-US', {
            weekday: 'short',
            day: 'numeric',
            month: 'short'
        });

    },


    /* =========================================
       UNLOCK PHONE
    ========================================= */

    unlock() {

        if (this.currentScreen !== 'lock') {
            return;
        }

        this.currentScreen = 'home';

    },


    /* =========================================
       OPEN APPLICATION
    ========================================= */

    openApp(appName) {

        this.activeApp = appName;

        this.currentScreen = 'app';

    },


    /* =========================================
       RETURN TO HOME SCREEN
    ========================================= */

    goHome() {

        this.activeApp = null;

        this.currentScreen = 'home';

    },


    /* =========================================
       CLEAR NOTIFICATIONS
    ========================================= */

    clearNotifications() {

        this.notificationsVisible = false;

    },


    /* =========================================
       TOUCH GESTURES
    ========================================= */

    touchStart(event) {

        if (!event.changedTouches || !event.changedTouches.length) {
            return;
        }

        this.touchStartY = event.changedTouches[0].clientY;

        this.touchStartX = event.changedTouches[0].clientX;

    },


    touchEnd(event) {

        if (!event.changedTouches || !event.changedTouches.length) {
            return;
        }

        const endY = event.changedTouches[0].clientY;

        const endX = event.changedTouches[0].clientX;

        const differenceY = this.touchStartY - endY;

        const differenceX = Math.abs(this.touchStartX - endX);

        // Ignore mostly horizontal gestures.

        if (differenceX > Math.abs(differenceY)) {
            return;
        }

        // Swipe up to unlock.

        if (
            this.currentScreen === 'lock' &&
            differenceY > 45
        ) {

            this.unlock();

            return;

        }

        // Swipe down from an application to return home.

        if (
            this.currentScreen === 'app' &&
            differenceY < -90 &&
            this.touchStartY < 120
        ) {

            this.goHome();

        }

    },


    /* =========================================
       CLEANUP
    ========================================= */

    destroy() {

        if (this.clockInterval) {

            window.clearInterval(this.clockInterval);

            this.clockInterval = null;

        }

    }

}));


/* =============================================
   START ALPINE
============================================= */

Alpine.start();
