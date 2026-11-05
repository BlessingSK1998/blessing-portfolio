// ─────────────────────────────────────────────────────────────
//  Portfolio content — edit this file to update the site.
//
//  Every project field:
//    id          unique slug (also used for the image file names)
//    title       project name
//    kind        'product'  → a deployed tool people can use
//                'analysis' → a research / analytical project
//    kindNote    short qualifier shown next to the kind badge
//    summary     one or two sentences shown on the card
//    categories  any of the FILTERS ids below (a project can have several)
//    tech        technology tags
//    github      repository URL, or null if the code is not public
//    live        live app URL, or null
//    liveLabel   button text for the live link
//    image       { base, width, height, source, fit }
//                base   → files are /projects/<base>-1280.webp and -640.webp
//                source → 'live'     screenshot of the live app
//                         'repo'     figure committed in the repository
//                         'notebook' figure produced by the project notebook
//                fit    → 'cover' for UI screenshots, 'contain' for charts
//                Set image to null to show an illustrative CSS preview.
//    featured    true → wider card at the top of the grid
// ─────────────────────────────────────────────────────────────

export const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'education', label: 'Education' },
  { id: 'ml', label: 'Machine Learning' },
  { id: 'research', label: 'Research' },
  { id: 'sports', label: 'Sports' },
  { id: 'tools', label: 'Data Tools' },
]

export const IMAGE_SOURCE_LABELS = {
  live: 'Screenshot of the live app',
  repo: 'Figure from the repository',
  notebook: 'Output from the project notebook',
}

export const projects = [
  {
    id: 'citeorchard',
    title: 'CiteOrchard',
    kind: 'product',
    kindNote: 'Live web app',
    summary:
      'A research workspace for discovering papers, comparing evidence side by side and following documented connections, from first question to a traceable synthesis.',
    categories: ['research', 'tools'],
    tech: ['Web app', 'Research workflow', 'Literature review'],
    github: null,
    live: 'https://citeorchard.com',
    liveLabel: 'Visit citeorchard.com',
    image: { base: 'citeorchard', width: 1280, height: 800, source: 'live', fit: 'cover' },
    featured: true,
  },
  {
    id: 'eduwarehouse',
    title: 'EduWarehouse',
    kind: 'product',
    kindNote: 'Data pipeline + live dashboard',
    summary:
      'An automated data-engineering pipeline: World Bank, UNESCO UIS and Eurostat education indicators land in DuckDB, are modelled with dbt, pass 32 data-quality tests, and refresh every week through GitHub Actions into a public dashboard.',
    categories: ['education', 'tools'],
    tech: ['Python', 'DuckDB', 'dbt', 'GitHub Actions', 'pytest', 'SQL'],
    github: 'https://github.com/BlessingSK1998/eduwarehouse',
    live: 'https://blessingsk1998.github.io/eduwarehouse/',
    liveLabel: 'Open the dashboard',
    image: { base: 'eduwarehouse', width: 1280, height: 800, source: 'live', fit: 'cover' },
    featured: true,
  },
  {
    id: 'modelmatch',
    title: 'ModelMatch',
    kind: 'product',
    kindNote: 'Streamlit app',
    summary:
      'A data science workspace that takes a dataset from upload through quality review, automatic exploration and validated model comparison to held-out predictions and exports.',
    categories: ['ml', 'tools'],
    tech: ['Python', 'Streamlit', 'scikit-learn', 'Plotly', 'pandas', 'pytest'],
    github: 'https://github.com/BlessingSK1998/ModelMatch',
    live: 'https://blessing-modelmatch.streamlit.app/',
    liveLabel: 'Open live app',
    image: { base: 'modelmatch', width: 1280, height: 800, source: 'live', fit: 'cover' },
  },
  {
    id: 'datacheck',
    title: 'DataCheck',
    kind: 'product',
    kindNote: 'Streamlit app',
    summary:
      'Turns an unfamiliar CSV or Excel file into an explainable quality report: blanks, duplicates, category variants and outliers, with opt-in cleaning and downloadable change logs.',
    categories: ['tools', 'education'],
    tech: ['Python', 'Streamlit', 'pandas', 'openpyxl', 'Docker'],
    github: 'https://github.com/BlessingSK1998/DataCheck',
    live: 'https://wruj3msd9wtshpkozw4lvd.streamlit.app/',
    liveLabel: 'Open live app',
    image: { base: 'datacheck', width: 1280, height: 800, source: 'live', fit: 'cover' },
  },
  {
    id: 'universityscope',
    title: 'UniversityScope',
    kind: 'analysis',
    kindNote: 'with interactive demo',
    summary:
      'Global university performance and coverage across 3,146 ranking records in 131 countries, with score clustering, a Constructor University peer benchmark and a browser dashboard.',
    categories: ['education', 'research', 'ml'],
    tech: ['Python', 'pandas', 'scikit-learn', 'D3', 'Jupyter'],
    github: 'https://github.com/BlessingSK1998/UniversityScope',
    live: 'https://universityscope-blessing.pearlypanda9.chatgpt.site',
    liveLabel: 'Open demo (fictional data)',
    image: { base: 'universityscope', width: 1280, height: 800, source: 'live', fit: 'cover' },
  },
  {
    id: 'apexlab',
    title: 'ApexLab',
    kind: 'analysis',
    kindNote: 'with live dashboard',
    summary:
      'Formula 1 race analysis of the 2026 Barcelona Grand Prix from OpenF1 timing data: lap replay, pace comparison, tyre stints and a clearly illustrative pit-strategy simulator.',
    categories: ['sports'],
    tech: ['Python', 'pandas', 'Plotly', 'JavaScript', 'OpenF1'],
    github: 'https://github.com/BlessingSK1998/ApexLab',
    live: 'https://apexlab-hamilton-barcelona.pearlypanda9.chatgpt.site',
    liveLabel: 'Open live dashboard',
    image: { base: 'apexlab', width: 1280, height: 800, source: 'live', fit: 'cover' },
  },
  {
    id: 'football-vision',
    title: 'Football Vision AI',
    kind: 'analysis',
    kindNote: 'Notebook',
    summary:
      'Computer vision on football footage: player detection and tracking, camera-motion compensation, team separation by jersey colour and speed estimation on a top-down pitch.',
    categories: ['sports', 'ml'],
    tech: ['Python', 'YOLO (Ultralytics)', 'OpenCV', 'scikit-learn', 'Jupyter'],
    github: 'https://github.com/BlessingSK1998/Football-Vision',
    live: null,
    image: { base: 'football-vision', width: 841, height: 547, source: 'notebook', fit: 'contain' },
  },
  {
    id: 'oceanscope',
    title: 'OceanScope AI',
    kind: 'analysis',
    kindNote: 'Notebook + report',
    summary:
      'Explainable machine learning on an ocean-climate dataset: coral bleaching severity, marine heatwaves and species counts, comparing gradient-boosted models with statistical baselines.',
    categories: ['ml', 'research'],
    tech: ['Python', 'XGBoost', 'CatBoost', 'SHAP', 'statsmodels', 'Plotly'],
    github: 'https://github.com/BlessingSK1998/OceanScope-AI-Observatory',
    live: null,
    image: { base: 'oceanscope', width: 705, height: 556, source: 'notebook', fit: 'contain' },
  },
  {
    id: 'resilienceafrica',
    title: 'ResilienceAfrica',
    kind: 'analysis',
    kindNote: 'MSc thesis research',
    summary:
      'HIV/AIDS, health systems and economic development across 48 Sub-Saharan African countries, 1990–2023, as an interactive research report with panel regression models.',
    categories: ['research'],
    tech: ['Python', 'statsmodels', 'Streamlit', 'Plotly', 'Power BI'],
    github: 'https://github.com/BlessingSK1998/ResilienceAfrica',
    live: 'https://sn8qwviwero3futjtggbwg.streamlit.app/',
    liveLabel: 'Open interactive report',
    image: { base: 'resilienceafrica', width: 1280, height: 768, source: 'repo', fit: 'contain' },
  },
]

// Skills grouped by area. Only list tools that appear in the projects above.
export const skillGroups = [
  {
    title: 'Data analysis',
    blurb: 'Cleaning, validating and modelling real data with the assumptions written down.',
    items: ['Python', 'pandas', 'NumPy', 'SQL (SQLite)', 'statsmodels', 'Panel regression', 'Data quality checks', 'Jupyter'],
  },
  {
    title: 'Machine learning',
    blurb: 'Validated model comparison, explainability and honest evaluation.',
    items: ['scikit-learn', 'XGBoost', 'CatBoost', 'SHAP', 'Clustering (K-means)', 'Computer vision (YOLO, OpenCV)', 'Cross-validation'],
  },
  {
    title: 'Visualisation',
    blurb: 'Dashboards and figures that make a finding easy to inspect.',
    items: ['Plotly', 'Matplotlib', 'D3', 'Power BI', 'Streamlit dashboards', 'Choropleth maps'],
  },
  {
    title: 'Development',
    blurb: 'Shipping analysis as tools people can actually open and use.',
    items: ['Streamlit', 'JavaScript', 'HTML & CSS', 'Git & GitHub', 'GitHub Actions', 'pytest', 'Docker'],
  },
]

export const profile = {
  name: 'Blessing Sekeramavi',
  headline: 'Data Scientist',
  location: 'Bremen, Germany',
  email: 'blessingsekeramai@gmail.com',
  github: 'https://github.com/BlessingSK1998',
  githubHandle: 'BlessingSK1998',
  interests: ['Education', 'Social impact', 'Research technology', 'Sports analytics'],
  education: [
    {
      degree: 'MSc Data Science for Society & Business',
      school: 'Constructor University',
      note: 'Thesis on HIV/AIDS and socioeconomic resilience in Sub-Saharan Africa, which became ResilienceAfrica.',
    },
    {
      degree: 'BCom Law',
      school: 'Varsity College',
      note: 'A grounding in commerce, regulation and careful, evidence-based argument.',
    },
  ],
}
