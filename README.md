# 📝 Daily Todo Tracker

A simple, elegant web-based personal daily todo tracker built with vanilla HTML, CSS, and JavaScript. All data is stored locally in your browser using LocalStorage - no backend required!

**🔒 100% Private & Secure** - All data stays on your device. No servers, no tracking, no accounts. Virus-free PWA (Progressive Web App).

## ✨ Features

- ✅ Add, edit, and delete daily tasks
- ☑️ Check/uncheck tasks to mark them as done
- 📅 Automatic date-based task organization
- 💾 Data persists across browser refreshes
- 📊 Weekly and monthly statistics
- 📱 Mobile-friendly responsive design
- 🎨 Clean, distraction-free UI

## 🚀 How to Run

1. Simply open `index.html` in your web browser
2. That's it! No installation, no build process, no dependencies.

**📤 Want to share with others?** See [SHARING_GUIDE.md](SHARING_GUIDE.md) for complete instructions on sharing and handling updates.

**Options:**
- Double-click `index.html` to open in your default browser
- Right-click and select "Open with" your preferred browser
- Or use a local server (optional):
  ```bash
  # Python 3
  python3 -m http.server 8000
  
  # Node.js (if you have http-server installed)
  npx http-server
  ```
  Then visit `http://localhost:8000`

## 📱 Install as PWA (Progressive Web App) - Android & iOS

This app can be installed on your phone/tablet for an app-like experience!

### For Android Users:

1. **Open the app** in Chrome browser (must use Chrome)
2. **Look for the install prompt** at the bottom of the screen, OR
3. **Manual install:**
   - Tap the **menu** (3 dots) in Chrome
   - Select **"Add to Home screen"** or **"Install app"**
   - Tap **"Add"** or **"Install"**
4. **Done!** The app now appears on your home screen like a native app
5. **Works offline** after first load - no internet needed!

### For iOS Users (iPhone/iPad):

1. **Open the app** in Safari browser
2. Tap the **Share button** (square with arrow)
3. Scroll down and tap **"Add to Home Screen"**
4. Tap **"Add"**
5. **Done!** The app appears on your home screen

### Benefits of Installing:

- ✅ **App-like experience** - Opens in standalone window (no browser UI)
- ✅ **Works offline** - No internet needed after first load
- ✅ **Fast** - Cached locally for instant loading
- ✅ **Private** - All data stays on your device
- ✅ **No app store** - Install directly from browser

### 🔒 Privacy & Security

**100% Safe & Virus-Free:**
- No executable files (.exe, .apk)
- Runs in browser sandbox (cannot access system)
- All data stored locally on YOUR device
- No backend servers, no data transmission
- No tracking, no analytics

See [PRIVACY_SECURITY.md](PRIVACY_SECURITY.md) for complete details.

### Creating App Icons

If you want custom icons, open `create-icons.html` in a browser to generate them, or use any 192x192 and 512x512 PNG images named `icon-192.png` and `icon-512.png`.

## 📊 Data Storage Model

All data is stored in your browser's LocalStorage under the key `dailyTodoTracker`.

### Storage Structure

```json
{
  "2026-02-03": [
    {
      "id": "unique-id-123",
      "text": "Go to the gym",
      "done": true
    },
    {
      "id": "unique-id-456",
      "text": "Read for 30 minutes",
      "done": false
    }
  ],
  "2026-02-04": [
    {
      "id": "unique-id-789",
      "text": "Finish project proposal",
      "done": false
    }
  ]
}
```

### Key Points:
- **Date Keys**: Format is `YYYY-MM-DD`
- **Task ID**: Unique identifier generated using timestamp + random string
- **Task Text**: User-entered task description
- **Done**: Boolean indicating completion status

### Where is the data stored?
- **Chrome/Edge**: `localStorage` in browser profile
- **Firefox**: Similar location in profile
- **Safari**: Similar location in profile

⚠️ **Important**: Clearing browser data will delete all tasks!

## 📖 How to Use

### Today View
1. Type your task in the input field
2. Click "Add Task" or press Enter
3. Click the checkbox to mark tasks as complete
4. Click on task text to edit it inline
5. Click "Delete" to remove a task

### Weekly Report
- Shows last 7 days of activity
- Displays completion percentage
- Daily breakdown with progress bars

### Monthly Report
- Shows current month statistics
- Total tasks and completion rate
- Number of active days
- Daily breakdown for the month

## 🔧 Code Architecture

### File Structure
```
├── index.html       # Main HTML structure
├── style.css        # All styling and responsive design
└── app.js          # Application logic
```

### JavaScript Modules (app.js)

1. **StorageManager**: Handles all localStorage operations
2. **DateUtils**: Date formatting and manipulation utilities
3. **TaskManager**: CRUD operations for tasks
4. **StatsCalculator**: Calculates statistics for reports
5. **UIRenderer**: Renders all UI components
6. **EventHandlers**: Manages user interactions
7. **App**: Main application initializer

## 🎯 Future Extension Ideas

### Easy Extensions:
1. **Task Priority**: Add priority levels (high, medium, low)
   - Add a `priority` field to task object
   - Update UI to show color-coded priorities
   - Add filtering by priority

2. **Task Categories**: Group tasks by category
   - Add a `category` field (work, personal, health, etc.)
   - Add category selector
   - Filter tasks by category

3. **Dark Mode**: Add theme toggle
   - Store theme preference in localStorage
   - Add CSS variables for dark theme
   - Add toggle button in header

4. **Export Data**: Download tasks as JSON/CSV
   - Add export button
   - Generate file with `Blob` API
   - Trigger download

5. **Search/Filter**: Search through tasks
   - Add search input
   - Filter tasks by text match
   - Show search results

### Medium Extensions:
1. **Recurring Tasks**: Set tasks to repeat daily/weekly
2. **Task Notes**: Add detailed notes to tasks
3. **Time Tracking**: Log time spent on tasks
4. **Reminders**: Browser notifications for tasks
5. **Multiple Lists**: Create separate todo lists

### Advanced Extensions:
1. **Cloud Sync**: Integrate with Firebase or similar
2. **Collaboration**: Share lists with others
3. **Analytics Dashboard**: Advanced charts and insights
4. **Import/Export**: Backup and restore functionality
5. **Keyboard Shortcuts**: Power user features

## 🛠️ Customization

### Colors
Edit CSS variables in `style.css`:
```css
:root {
    --primary-color: #4a90e2;    /* Main theme color */
    --success-color: #27ae60;    /* Completion color */
    --danger-color: #e74c3c;     /* Delete button */
    /* ... more colors ... */
}
```

### Storage Key
Change the storage key in `app.js`:
```javascript
const StorageManager = {
    STORAGE_KEY: 'myCustomKey',
    // ...
};
```

### Date Format
Modify date display in `DateUtils.getReadableDate()` in `app.js`

## 🐛 Troubleshooting

**Tasks not saving?**
- Check if localStorage is enabled in your browser
- Check browser console for errors
- Ensure you're not in private/incognito mode (some browsers restrict localStorage)

**UI looks broken?**
- Clear browser cache
- Ensure all three files are in the same directory
- Check browser console for loading errors

**Old data from testing?**
- Open browser DevTools (F12)
- Go to Application → Local Storage
- Find and delete `dailyTodoTracker` key

## 📱 Browser Support

Works on all modern browsers:
- ✅ Chrome/Edge (v90+)
- ✅ Firefox (v88+)
- ✅ Safari (v14+)
- ✅ Mobile browsers

## 📄 License

Free to use and modify for personal or commercial projects.

## 🙏 Credits

Built with ❤️ using vanilla web technologies.

---

**Enjoy tracking your daily progress! 🚀**
