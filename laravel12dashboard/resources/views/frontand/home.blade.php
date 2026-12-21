<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="description" content="A simple, secure workspace for managing your account and daily work.">
    <title>{{ config('app.name', 'Laravel') }} — Your workspace, simplified</title>
    <link rel="stylesheet" href="{{ asset('css/style.css') }}">
</head>
<body>
    <header class="site-header">
        <div class="container header-inner">
            <a class="brand" href="{{ url('/') }}" aria-label="{{ config('app.name', 'Laravel') }} home">
                <span class="brand-mark" aria-hidden="true">
                    <svg viewBox="0 0 24 24" role="img">
                        <path d="M12 3 3.5 7.7v8.6L12 21l8.5-4.7V7.7L12 3Zm0 2.3 5.8 3.2-5.8 3.2-5.8-3.2L12 5.3Zm-6.5 5 5.5 3v5.1l-5.5-3V10.3Zm7.5 8.1v-5.1l5.5-3v5.1l-5.5 3Z"/>
                    </svg>
                </span>
                <span>{{ config('app.name', 'Laravel') }}</span>
            </a>

            <nav class="main-nav" aria-label="Primary navigation">
                <a href="#features">Features</a>
                <a href="#about">About</a>
                @auth
                    <a class="button button-small" href="{{ route('dashboard') }}">Dashboard</a>
                @else
                    <a class="nav-login" href="{{ route('login') }}">Log in</a>
                    <a class="button button-small" href="{{ route('register') }}">Get started</a>
                @endauth
            </nav>
        </div>
    </header>

    <main id="main-content">
        <section class="hero">
            <div class="container hero-grid">
                <div class="hero-copy">
                    <p class="eyebrow"><span></span> Your work, in one place</p>
                    <h1>Manage your work with clarity.</h1>
                    <p class="hero-description">
                        A focused workspace that brings your account, products, and everyday tasks together—so you can spend less time organizing and more time moving forward.
                    </p>
                    <div class="hero-actions">
                        @auth
                            <a class="button" href="{{ route('dashboard') }}">Go to dashboard</a>
                        @else
                            <a class="button" href="{{ route('register') }}">Create free account</a>
                            <a class="button button-secondary" href="{{ route('login') }}">Log in</a>
                        @endauth
                    </div>
                    <p class="hero-note">Simple setup. Secure access. No credit card required.</p>
                </div>

                <div class="dashboard-preview" aria-label="Workspace preview">
                    <div class="preview-topbar">
                        <span class="preview-dot"></span>
                        <span class="preview-dot"></span>
                        <span class="preview-dot"></span>
                    </div>
                    <div class="preview-body">
                        <div class="preview-sidebar">
                            <span class="preview-logo"></span>
                            <span></span><span></span><span></span><span></span>
                        </div>
                        <div class="preview-content">
                            <div class="preview-heading">
                                <span></span>
                                <i></i>
                            </div>
                            <div class="preview-stats">
                                <span></span><span></span><span></span>
                            </div>
                            <div class="preview-chart">
                                <span></span><span></span><span></span><span></span><span></span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <section class="features-section" id="features">
            <div class="container">
                <div class="section-heading">
                    <p class="eyebrow"><span></span> Built for everyday work</p>
                    <h2>Everything you need, without the clutter.</h2>
                    <p>A clean foundation for managing your account and keeping daily operations organized.</p>
                </div>

                <div class="feature-grid">
                    <article class="feature-card">
                        <div class="feature-icon" aria-hidden="true">
                            <svg viewBox="0 0 24 24"><path d="M12 2 4 5.5v6.2c0 5.1 3.4 9.8 8 10.3 4.6-.5 8-5.2 8-10.3V5.5L12 2Zm0 2.2 5.8 2.5v5c0 3.9-2.4 7.6-5.8 8.1-3.4-.5-5.8-4.2-5.8-8.1v-5L12 4.2Zm-1 11.2-3-3 1.4-1.4 1.6 1.6 3.6-3.6 1.4 1.4-5 5Z"/></svg>
                        </div>
                        <h3>Secure by design</h3>
                        <p>Your account and information are protected with secure authentication and a privacy-first approach.</p>
                    </article>

                    <article class="feature-card">
                        <div class="feature-icon" aria-hidden="true">
                            <svg viewBox="0 0 24 24"><path d="M4 3h16a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Zm1 2v14h14V5H5Zm2 10h3v2H7v-2Zm0-4h3v2H7v-2Zm5 4h5v2h-5v-2Zm0-4h5v2h-5v-2Z"/></svg>
                        </div>
                        <h3>Clear dashboard</h3>
                        <p>Find what matters quickly with a focused dashboard that keeps essential tools within easy reach.</p>
                    </article>

                    <article class="feature-card">
                        <div class="feature-icon" aria-hidden="true">
                            <svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm0 2a8 8 0 1 1-8 8 8 8 0 0 1 8-8Zm1 3v4.2l3.2 2-.9 1.6-4.3-2.6V7h2Z"/></svg>
                        </div>
                        <h3>Stay organized</h3>
                        <p>Keep your account details and working information organized in a reliable, easy-to-use space.</p>
                    </article>
                </div>
            </div>
        </section>

        <section class="cta-section" id="about">
            <div class="container cta-panel">
                <div>
                    <p class="eyebrow eyebrow-light"><span></span> Get started today</p>
                    <h2>Ready to simplify your workspace?</h2>
                    <p>Create your account and start organizing your work in minutes.</p>
                </div>
                @auth
                    <a class="button button-light" href="{{ route('dashboard') }}">Open dashboard</a>
                @else
                    <a class="button button-light" href="{{ route('register') }}">Create your account</a>
                @endauth
            </div>
        </section>
    </main>

    <footer class="site-footer">
        <div class="container footer-inner">
            <a class="brand" href="{{ url('/') }}">
                <span class="brand-mark" aria-hidden="true">
                    <svg viewBox="0 0 24 24"><path d="M12 3 3.5 7.7v8.6L12 21l8.5-4.7V7.7L12 3Zm0 2.3 5.8 3.2-5.8 3.2-5.8-3.2L12 5.3Zm-6.5 5 5.5 3v5.1l-5.5-3V10.3Zm7.5 8.1v-5.1l5.5-3v5.1l-5.5 3Z"/></svg>
                </span>
                <span>{{ config('app.name', 'Laravel') }}</span>
            </a>
            <p>&copy; {{ date('Y') }} {{ config('app.name', 'Laravel') }}. All rights reserved.</p>
        </div>
    </footer>
</body>
</html>