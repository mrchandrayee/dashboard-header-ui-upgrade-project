# Dashboard Header UI Upgrade — Runnable Project

Recreation of the uploaded **“Dashboard Header UI Upgrade — HTML | CSS”** video.

## Included

### Basic Header
- Left menu button
- Search, notification (badge count 2), settings and profile avatar

### Premium Header
- Floating rounded white header with soft shadow
- Orange/red gradient menu button hover/active state
- Search button
- Notification button with badge count 3
- Moon/sun theme toggle
- Orange `AV` profile avatar with green online status
- Interactive navigation, search, notifications and profile popovers
- Mark all notifications as read
- Responsive layout and dark theme

## Run

No build step or package installation is required.

1. Extract the ZIP.
2. Open `index.html` in a modern browser.

Optional local server:

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000`.

## Project structure

```text
dashboard-header-ui-upgrade-project/
├── index.html
├── README.md
├── css/
│   └── styles.css
└── js/
    └── app.js
```

## Code visibly readable in the video

### HTML

```html
<button class="premium-menu-btn"></button>
<div class="right">
  <button class="premium-btn">
    <span class="material-symbols-rounded">search</span>
  </button>
  <button class="premium-btn notification">
    <span class="material-symbols-rounded">notifications</span>
    <span class="badge">3</span>
  </button>
  <button class="premium-btn">
    <span class="material-symbols-rounded">dark_mode</span>
  </button>
  <div class="profile">
    <span>AV</span>
    <span class="status"></span>
  </div>
</div>
```

### CSS

```css
.premium-menu-btn, .premium-btn {
  width: 48px;
  height: 48px;
  border-radius: 16px;
  background: #F4F5F7;
  display: flex;
  cursor: pointer;
  transition: .35s ease;
}

.premium-menu-btn:hover, .premium-btn:hover {
  background: linear-gradient(135deg, #F97316, #EF4444);
  box-shadow:
    0 12px 24px rgba(249, 115, 22, .24),
    0 6px 14px rgba(239, 68, 68, .18);
}

.profile {
  font-size: 20px;
  font-weight: 700;
  color: #fff;
  transition: .35s ease;
}
```

The video shows HTML and CSS code panels; only the readable visible portions are transcribed
above. The runnable project expands those snippets into complete interactions. It is a
reconstruction, not a byte-for-byte copy of the original source.
