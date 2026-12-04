<div>
    <!doctype html>
    <html lang="en">

        <head>
            <meta charset="utf-8" />
            <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
            <title>Your Name – Portfolio</title>
            <link rel="stylesheet" href="style.css" />
        </head>

        <body>
            <div class="phone" id="phone">
                <div class="screen">
                    <div class="island"></div>
                    <div class="status">
                        <span id="sbTime">9:41</span><span class="r"><span>5G</span><span
                                class="bat"><i></i></span></span>
                    </div>

                    <section id="home" aria-label="Home screen">
                        <div class="wall"></div>
                        <div class="grid" id="grid"></div>
                        <button class="lockbtn" id="relock" aria-label="Lock screen">🔒 Lock</button>
                        <div class="dots"><i></i><i></i></div>
                        <div class="dock" id="dock"></div>
                    </section>

                    <section id="view" aria-live="polite">
                        <div class="head" id="vHead"></div>
                        <div class="body" id="vBody"></div>
                    </section>

                    <section id="lock" aria-label="Lock screen">
                        <div class="wall"></div>
                        <div class="date" id="lDate"></div>
                        <div class="clock" id="lClock"></div>
                        <div class="who">Welcome – you’re looking at Your Name’s portfolio</div>
                        <div class="notes">
                            <div class="note" tabindex="0" role="button">
                                <div class="ic" style="background: #34c759">💼</div>
                                <div>
                                    <b>Open to work</b><span>Available for freelance and full-time roles.</span>
                                </div>
                                <time>now</time>
                            </div>
                            <div class="note" tabindex="0" role="button">
                                <div class="ic" style="background: #0a84ff">🚀</div>
                                <div>
                                    <b>New project shipped</b><span>Case study added to Projects.</span>
                                </div>
                                <time>2h ago</time>
                            </div>
                            <div class="note" tabindex="0" role="button">
                                <div class="ic" style="background: #ff9f0a">✉️</div>
                                <div>
                                    <b>Say hello</b><span>Swipe up and open Contact to reach me.</span>
                                </div>
                                <time>1d ago</time>
                            </div>
                        </div>
                        <div class="q l">🔦</div>
                        <div class="q r">📷</div>
                        <button class="unlock" id="unlockBtn">
                            <small>Swipe up or click to open</small>
                            <div class="bar"></div>
                        </button>
                    </section>
                    <button class="hbar" id="hbar" aria-label="Go home"></button>
                </div>
            </div>

            <script src="https://cdnjs.cloudflare.com/ajax/libs/animejs/3.2.1/anime.min.js"></script>
            <script src="script.js"></script>
        </body>

    </html>
</div>
