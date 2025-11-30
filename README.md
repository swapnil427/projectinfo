# EDAI • CN • CC Initiative Dashboard

A Bootstrap 5 + jQuery web application showcasing three major initiatives using dynamic toggleable pills/tabs.

## 🎯 Project Overview

This dashboard demonstrates the relevance and impact of:
- **EDAI** – AI Platform for Farmers (Smart Agriculture System)
- **CN** – Decentralized Medical Record System (Blockchain Healthcare)
- **CC** – E-Commerce Platform Using SOAP Web Services

## 📁 File Structure

```
cnn_assignment/
├── index.html      # Main HTML structure with Bootstrap 5 layout
├── styles.css      # Custom styling (hero, pills, timeline, metrics)
├── script.js       # jQuery logic for dynamic content switching
└── README.md       # Project documentation
```

## 🚀 Technologies Used

| Technology | Purpose |
|------------|---------|
| Bootstrap 5 | Responsive layout, nav pills, cards |
| jQuery 3.7 | DOM manipulation, event handling |
| CSS3 | Custom gradients, animations, timeline |

---

## 📜 Code Explanation

### index.html

| Section | Description |
|---------|-------------|
| `<header class="hero">` | Gradient hero banner with project title |
| `<ul id="relevanceTabs">` | Nav pills container with `data-track` attributes |
| `<div id="trackMetrics">` | Container for dynamically injected metric cards |
| `<ul id="trackHighlights">` | List group for initiative highlights |
| `<div id="roadmapTimeline">` | Timeline container for roadmap steps |

---

### script.js – Function Explanations

#### `relevanceData` (Object)
```javascript
const relevanceData = {
    edai: { title, badge, summary, metrics, highlights },
    cn:   { ... },
    cc:   { ... }
};
```
**Purpose:** Stores all initiative data (title, badge label, summary text, metrics array, highlights array) keyed by track ID.

---

#### `roadmapSteps` (Array)
```javascript
const roadmapSteps = [
    "Blueprint: ...",
    "Build: ...",
    ...
];
```
**Purpose:** Holds the four-phase roadmap descriptions rendered in the timeline section.

---

#### `renderMetrics(items)`
```javascript
function renderMetrics(items) {
    $metrics.empty();
    items.forEach((item) => {
        $metrics.append(`<div class="col-6 col-md-4">...</div>`);
    });
}
```
| Step | Action |
|------|--------|
| 1 | Clears existing metric cards using `$metrics.empty()` |
| 2 | Iterates over `items` array |
| 3 | Appends Bootstrap column with metric value and label |

---

#### `renderHighlights(items)`
```javascript
function renderHighlights(items) {
    $highlights.empty();
    items.forEach((text) => {
        $highlights.append(`<li class="list-group-item">${text}</li>`);
    });
}
```
| Step | Action |
|------|--------|
| 1 | Empties current list items |
| 2 | Loops through highlight strings |
| 3 | Appends each as a Bootstrap list-group-item |

---

#### `updatePanel(trackKey)`
```javascript
function updatePanel(trackKey) {
    const data = relevanceData[trackKey];
    if (!data) return;
    $title.text(data.title);
    $badge.text(data.badge);
    $summary.hide().text(data.summary).fadeIn(200);
    renderMetrics(data.metrics);
    renderHighlights(data.highlights);
}
```
| Step | Action |
|------|--------|
| 1 | Retrieves data object for the selected track |
| 2 | Guards against invalid keys |
| 3 | Updates title and badge text |
| 4 | Fades in the summary with 200ms animation |
| 5 | Calls `renderMetrics()` and `renderHighlights()` |

---

#### `renderRoadmap()`
```javascript
function renderRoadmap() {
    const $timeline = $("#roadmapTimeline");
    $timeline.empty();
    roadmapSteps.forEach((step, idx) => {
        $timeline.append(`
            <div class="timeline-step">
                <p class="text-uppercase text-muted small mb-1">Phase ${idx + 1}</p>
                <p class="mb-0">${step}</p>
            </div>
        `);
    });
}
```
| Step | Action |
|------|--------|
| 1 | Selects timeline container |
| 2 | Clears previous steps |
| 3 | Iterates with index to label phases |
| 4 | Appends timeline-step divs with phase numbers |

---

#### Tab Click Handler
```javascript
$("#relevanceTabs button").on("click", function () {
    const trackKey = $(this).data("track");
    $("#relevanceTabs button").removeClass("active");
    $(this).addClass("active");
    updatePanel(trackKey);
});
```
| Step | Action |
|------|--------|
| 1 | Binds click event to all tab buttons |
| 2 | Reads `data-track` attribute from clicked button |
| 3 | Removes `active` class from all tabs |
| 4 | Adds `active` class to clicked tab |
| 5 | Calls `updatePanel()` with selected track |

---

### styles.css – Key Styles

| Class | Purpose |
|-------|---------|
| `.hero` | Radial gradient background (purple → indigo) |
| `.nav-pills .nav-link.active` | Gradient background with box-shadow |
| `.metric-card` | Soft purple background for stat cards |
| `.timeline` | Vertical line with positioned dot markers |
| `.timeline-step::before` | Purple circle markers for each phase |

---

## 🖥️ How to Run

1. Clone the repository
2. Open `index.html` in any modern browser
3. Click pills to switch between initiatives

---

## 👤 Author

Swapnil Chidrawar

## 📄 License

MIT License
