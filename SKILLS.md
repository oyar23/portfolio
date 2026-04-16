# The Crafted Analyst — Portfolio Guide

## Folder Structure

```
portfolio/
├── public/index.html
├── src/
│   ├── index.js                         # Entry point
│   ├── index.css                        # Global styles + CSS variables + animations
│   ├── App.jsx                          # Routing + dark mode toggle
│   ├── data/
│   │   └── projects.js                  # ⭐ MAIN EDIT FILE — all content lives here
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.jsx               # Top nav + dark mode toggle
│   │   │   ├── MobileNav.jsx            # Bottom mobile nav bar
│   │   │   └── Footer.jsx               # Footer with links
│   │   ├── ui/
│   │   │   ├── ProjectCard.jsx          # Reusable project card
│   │   │   ├── KpiCard.jsx              # KPI metric card with delta arrow
│   │   │   ├── ChartRenderer.jsx        # Auto-selects Recharts chart by type
│   │   │   ├── SkillCard.jsx            # Skill item with level dots
│   │   │   ├── TimelineItem.jsx         # Experience timeline entry
│   │   │   └── FilterButton.jsx         # Category filter button
│   │   └── animations/
│   │       └── FadeInUp.jsx             # Reusable scroll-triggered animation
│   └── pages/
│       ├── Home.jsx                     # Hero + skills + featured projects
│       ├── Projects.jsx                 # Full catalog with filters
│       ├── ProjectDetail.jsx            # Individual project dashboard
│       ├── About.jsx                    # Bio + skills + experience
│       └── Contact.jsx                  # Contact form + social links
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

---

## How to Add a New Project

1. Open `src/data/projects.js`
2. Copy an existing project object in the `PROJECTS_DATA` array
3. Paste it at the end of the array (before the closing `]`)
4. Change these fields:
   - `id`: unique URL slug (no spaces, lowercase)
   - `title`, `subtitle`, `description`
   - `category`: one of `"ETL Pipelines"`, `"Data Modeling"`, `"Visualization"`, `"Machine Learning"` — or any new string (categories auto-generate)
   - `date`: display date string
   - `featured`: set to `true` to show on the Home page
   - `gradientFrom` / `gradientTo`: hex colors for the banner
   - `techStack`: array of strings
   - `achievements`: array of strings
   - `kpis`: array of KPI objects
   - `charts`: array of chart objects

The project will automatically appear on the Projects page and get its own route at `/proyectos/your-id`.

---

## Available Chart Types

### LineChart
```js
{
  type: "LineChart",
  title: "My Line Chart",
  nameKey: "month",
  dataKey: "value",
  color: "#000080",
  data: [
    { month: "Jan", value: 100 },
    { month: "Feb", value: 150 },
    { month: "Mar", value: 200 }
  ]
}
```

### BarChart
```js
{
  type: "BarChart",
  title: "My Bar Chart",
  nameKey: "category",
  dataKey: "count",
  color: "#56642b",
  data: [
    { category: "A", count: 42 },
    { category: "B", count: 28 },
    { category: "C", count: 15 }
  ]
}
```

### AreaChart
```js
{
  type: "AreaChart",
  title: "My Area Chart",
  nameKey: "day",
  dataKey: "records",
  color: "#3239a3",
  data: [
    { day: "Mon", records: 1200 },
    { day: "Tue", records: 1500 },
    { day: "Wed", records: 1800 }
  ]
}
```

### PieChart
```js
{
  type: "PieChart",
  title: "My Pie Chart",
  nameKey: "segment",
  dataKey: "value",
  color: "#000080",
  data: [
    { segment: "Slice A", value: 40 },
    { segment: "Slice B", value: 30 },
    { segment: "Slice C", value: 30 }
  ]
}
```

---

## How to Add a New Chart Type

1. Open `src/components/ui/ChartRenderer.jsx`
2. Import the new Recharts component at the top
3. Add a new `case` in the `switch` statement
4. Use `chart.data`, `chart.nameKey`, `chart.dataKey`, `chart.color`
5. Update the type comment in `projects.js` for reference

---

## How to Update Personal Info

Edit the `PERSONAL_INFO` object in `src/data/projects.js`:

```js
export const PERSONAL_INFO = {
  name: "Your Name",
  role: "Your Title",
  location: "Your Location",
  bio: "Short bio...",
  longBio: "Longer bio for About page...",
  avatar: null,              // null = initials, or set a URL/path
  linkedin: "https://...",
  github: "https://...",
  email: "you@email.com"
};
```

---

## How to Add/Edit Skills

Edit the `SKILLS_DATA` array in `src/data/projects.js`:

```js
{ name: "Tool Name", icon: "icon_name", category: "Category", level: 4 }
```

- `icon`: any [Material Symbols Outlined](https://fonts.google.com/icons) name
- `category`: skills are grouped by this string on the About page
- `level`: 1–5, rendered as filled dots

### Adding a New Skill Category

Just use a new `category` string — it auto-groups on the About page:

```js
{ name: "Terraform", icon: "cloud_sync", category: "Infrastructure", level: 3 }
```

---

## How to Add Experience Entries

Edit the `EXPERIENCE_DATA` array in `src/data/projects.js`:

```js
{
  role: "Job Title",
  company: "Company Name",
  period: "2020 – 2022",
  current: false,           // true shows "Present" styling
  description: "What you did...",
  tags: ["Python", "SQL"]
}
```

---

## How to Mark a Project as Featured (Home Page)

Set `featured: true` on any project in `PROJECTS_DATA`:

```js
featured: true,   // appears on Home page grid
featured: false,  // only appears on Projects catalog page
```

---

## Color Palette Reference

### Light Mode
| Variable                    | Value     |
|-----------------------------|-----------|
| `--primary`                 | `#00003c` |
| `--primary-container`       | `#000080` |
| `--secondary`               | `#56642b` |
| `--background`              | `#fff8ef` |
| `--surface-container-low`   | `#fbf3e4` |
| `--surface-container`       | `#f5edde` |
| `--surface-container-high`  | `#efe7d9` |
| `--surface-container-highest` | `#e9e2d3` |
| `--on-surface`              | `#1e1b13` |
| `--on-surface-variant`      | `#464653` |
| `--secondary-container`     | `#d6e7a1` |
| `--on-secondary-container`  | `#5a682f` |
| `--outline-variant`         | `#c6c5d5` |

### Dark Mode
| Variable                    | Value     |
|-----------------------------|-----------|
| `--primary`                 | `#bfc2ff` |
| `--primary-container`       | `#3239a3` |
| `--secondary`               | `#bdce89` |
| `--background`              | `#1a1814` |
| `--surface-container-low`   | `#1e1c17` |
| `--surface-container`       | `#242118` |
| `--surface-container-high`  | `#2e2b21` |
| `--surface-container-highest` | `#39352a` |
| `--on-surface`              | `#e8e1d2` |
| `--on-surface-variant`      | `#c8c6b5` |
| `--secondary-container`     | `#3e4c16` |
| `--on-secondary-container`  | `#bdce89` |
| `--outline-variant`         | `#47463a` |

---

## Quick Start

```bash
cd portfolio
npm install
npm start
```

The app runs at `http://localhost:3000`.
