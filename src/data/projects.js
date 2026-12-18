// All project content. The homepage cards and the detail pages both use this list.
//
// To add a project, copy one { ... } block, give it a new slug and edit the text.
// Leave a field as null (or []) until you can confirm the facts.
//
// Field formats:
//   slug         used in the page address; must be unique, lowercase, no spaces
//   group        'engineering' or 'software' (see projectGroups below)
//   year         null or text such as '2024'
//   context      null or where the work was done, such as a course or university
//   status       null or a short note such as 'Work in progress'
//   image        null or { src: 'images/railcall.webp', alt: 'What it shows' }
//   motivation, role, process, results, lessons
//                null, 'One paragraph' or ['First point', 'Second point']
//   objectives   null or ['First objective', 'Second objective']
//   gallery      [] or a list of { src, alt, caption }
//   repository   null or a full URL

// The sections on the homepage, in order.
export const projectGroups = [
  { id: 'engineering', title: 'Engineering and research' },
  { id: 'software', title: 'Software development' },
]

export const projects = [
  // ---------- Engineering and research ----------
  {
    slug: 'low-cement-aac',
    group: 'engineering',
    title: 'Low-Cement Autoclaved Aerated Concrete',
    category: 'Materials science',
    year: '2021–2024',
    context: "Master's thesis, University of Tartu",
    status: null,
    summary:
      "Master's thesis on a lightweight building block that needs less cement. Basalt fibers about doubled its strength relative to its density.",
    technologies: ['SEM/EDX', 'Mechanical testing', 'R', 'Excel'],
    featuresTitle: 'Variables studied',
    features: [
      'Basalt fiber length and content',
      'Water-to-solid ratio',
      'Gypsum-to-cement ratio',
      'Recycled AAC production waste as a cement replacement',
    ],
    image: {
      src: 'images/aac-fiber-length.webp',
      alt: 'Electron microscope images of aerated concrete beside a chart where 3 mm fibers give the highest mechanical efficiency',
    },

    motivation:
      'Cement production is a major source of CO₂ emissions. Autoclaved aerated concrete (AAC) already uses less cement than ordinary concrete, but its recipe still depends on it, and lower density usually means lower strength.',
    objectives: [
      'Make AAC stronger with basalt fibers and a better mix',
      'Replace part of the cement with gypsum and recycled AAC waste',
    ],
    role: 'I was the author of the thesis. I produced the lab batches, tested the samples and analysed the results.',
    process: [
      'Produced about 60 lab batches, each taking about 50 hours',
      'Cured the samples in a climate chamber, then autoclaved them at about 180 °C and 12 bar',
      'Measured compressive and tensile strength',
      'Examined fibers and pore walls with SEM and EDX',
      'Compared mixes by mechanical efficiency, which is strength relative to density',
    ],
    results: [
      '3 mm basalt fibers gave about twice the compressive efficiency of the reference mix',
      'A 65% water-to-solid ratio gave the best results',
      'Replacing about 7% of the cement with gypsum gave the highest efficiency among the cement-reduction mixes',
      'With 25% of the cement replaced by powdered AAC waste, the mix kept most of its efficiency',
      'Compressive and tensile strength were moderately correlated (R² ≈ 0.55)',
    ],
    lessons: [
      'Longer 5 mm fibers tended to clump together, so longer was not better',
      'The form of the recycled waste matters: slurry performed much worse than powder',
    ],
    gallery: [
      {
        src: 'images/aac-process.webp',
        alt: 'Diagram of the eight lab steps, from raw material preparation to microstructure analysis',
        caption: 'The lab process, from raw materials to microstructure analysis',
      },
      {
        src: 'images/aac-cement-reduction.webp',
        alt: 'Chart comparing mechanical efficiency for cement reductions from 0 to 35 percent',
        caption: 'Cement reduction with different combinations of gypsum and recycled waste',
      },
      {
        src: 'images/aac-strength-correlation.webp',
        alt: 'Scatter plot of compressive against tensile strength with a rising trend line',
        caption: 'Correlation between compressive and tensile strength',
      },
    ],
    repository: null,
  },
  {
    slug: 'factory-logistics',
    group: 'engineering',
    title: 'Factory Logistics',
    category: 'Industrial engineering',
    year: '2019–2020',
    context: 'University research and development project with an industrial partner',
    status: null,
    summary:
      'A study of how trucks, staff and visitors move through an electronics factory, with simulated layouts and a new signage plan.',
    technologies: ['AnyLogic', 'AutoCAD', 'Power BI', 'Excel', 'SketchUp'],
    featuresTitle: 'What the project covered',
    features: [
      'Vehicle and cargo flow mapping',
      'Time studies',
      'Traffic simulation',
      'Dock and parking layout',
      'Road signage design',
      'Logistics dashboards',
    ],
    image: {
      src: 'images/factory-bollards.webp',
      alt: '3D render of yellow and black bollards protecting factory loading docks',
    },

    motivation:
      'Supplier trucks, finished goods, waste collection, staff buses and visitors shared the same yards and roads. This caused queues at the docks, long waits and conflicts between flows, made worse by worn or missing signs.',
    objectives: [
      'Make internal traffic faster and safer',
      'Focus on low-cost changes with high value',
    ],
    role: 'As a researcher, I collected field data, mapped the flows, designed layouts and signage, built simulations and dashboards, and wrote reports.',
    process: [
      'Mapped 10 internal flows and the 7 points that generate them',
      'Recorded vehicle movements, waiting times and dock times',
      'Modelled the flows in AnyLogic to test layouts before proposing them',
      'Designed road markings and signs using the Brazilian national transport agency method',
      'Built Power BI dashboards to follow inbound logistics',
    ],
    results: [
      'Recommended a yard layout with a roundabout and angled docks, for safer two-way traffic and shorter manoeuvres',
      'Proposed re-angled docks in a second yard, adding dock spaces without reducing the circulation area',
      'Delivered a technical report, layout drawings, a signage plan with a budget, simulation models and dashboards',
    ],
    lessons: null,
    gallery: [
      {
        src: 'images/factory-simulation.webp',
        alt: 'AnyLogic flow diagram connecting vehicle sources, queues, docks and exits',
        caption: 'AnyLogic process model of the vehicle flows',
      },
      {
        src: 'images/factory-barrier.webp',
        alt: '3D render of a yellow protective barrier along a parking area',
        caption: '3D render of a proposed protective barrier',
      },
    ],
    repository: null,
  },
  {
    slug: 'hospital-cost-estimate',
    group: 'engineering',
    title: 'Hospital Cost Estimate',
    category: 'Construction management',
    year: '2014',
    context: 'Team course project, Illinois Institute of Technology',
    status: null,
    summary:
      'A $23.66 million cost estimate for a new 78,000 sq ft hospital. I estimated the structural work: concrete, masonry and metals.',
    technologies: ['RS Means', 'Excel', 'Quantity take-off'],
    featuresTitle: 'Structural work I estimated',
    features: [
      'Concrete: slabs, footings and formwork',
      'Masonry: concrete block walls and reinforcement',
      'Metals: steel beams, columns, joists and decking',
    ],
    image: {
      src: 'images/hospital-cost-by-division.webp',
      alt: 'Bar chart of estimated cost by construction division, with metals, masonry and concrete highlighted',
    },

    motivation:
      'A construction budget needs a reliable estimate before work begins. This course project used the drawings and specifications of a new critical access hospital in West Virginia.',
    objectives: [
      'Estimate the full project cost by construction division',
      'Check the detailed estimate against a faster square-foot estimate',
    ],
    role: 'In a team of four, I was responsible for the structural divisions: concrete, masonry and metals.',
    process: [
      'Created a square-foot estimate as a baseline: $19.4 million',
      'Measured quantities from the structural drawings',
      'Priced each item with RS Means cost data',
      'Combined all divisions and reviewed options to save costs',
    ],
    results: [
      'Final team estimate: $23.66 million',
      'My structural package: $2.86 million, about 12% of the project',
    ],
    lessons: [
      'A quick estimate is a useful check on a detailed one',
      'Assumptions must be written down when the documents leave a gap',
    ],
    gallery: [
      {
        src: 'images/hospital-cost-by-division.webp',
        alt: 'Bar chart of estimated cost by construction division. Heating and ventilation is the largest at 10.12 million dollars.',
        caption: 'Estimated cost by division, with my structural work in blue',
      },
    ],
    repository: null,
  },
  {
    slug: 'climbing-gyms-gis',
    group: 'engineering',
    title: 'Climbing Gym Site Analysis',
    category: 'GIS and data analysis',
    year: '2016',
    context: 'Team course project, Illinois Institute of Technology',
    status: null,
    summary:
      'A map-based study of 35 climbing gyms in Illinois that combines population, income and competition to find the best place for a new one.',
    technologies: ['ArcGIS', 'QGIS', 'Excel', 'US Census data'],
    featuresTitle: 'Methods',
    features: [
      'Data collection and geocoding',
      'Joining census data to county maps',
      'Thematic mapping',
      'Site suitability scoring',
    ],
    image: {
      src: 'images/gis-suggested-locations.webp',
      alt: 'Map of Illinois counties shaded by how suitable they are for a new climbing gym',
    },

    motivation:
      'Illinois has very little natural rock, so most climbers depend on gyms. The project asked where people can climb now, and where a new gym would make most sense.',
    objectives: [
      'Map the climbing facilities in the state',
      'Recommend a location for a new gym',
    ],
    role: null,
    process: [
      'Started with 46 listed gyms and checked each one, leaving 35 active facilities',
      'Recorded details such as price, wall height, capacity and location',
      'Joined the map to county population and household income',
      'Scored each county by population, income and existing gyms',
    ],
    results: [
      'Recommended Kendall County: the highest median income in the state and no climbing gym',
      'Kendall and its neighbouring counties had about 2.55 million people and only 3 gyms',
      'Gym locations followed population more than income',
    ],
    lessons: [
      'Public listings go out of date, so each source needs checking',
      'A clear map can turn a complex analysis into a simple recommendation',
    ],
    gallery: [
      {
        src: 'images/gis-suggested-locations.webp',
        alt: 'Map of Illinois with Kendall, Winnebago, Peoria, Sangamon and Madison counties in the darkest shade',
        caption: 'Suggested counties: darker means more suitable',
      },
      {
        src: 'images/gis-population.webp',
        alt: 'Map of Illinois population by county with climbing gyms clustered around Chicago',
        caption: 'Population by county, with existing gyms',
      },
    ],
    repository: null,
  },

  // ---------- Software development ----------
  {
    slug: 'numbers-dont-lie',
    group: 'software',
    title: "Numbers Don't Lie",
    category: 'Full-stack and AI',
    year: '2026',
    context: 'kood/Jõhvi coding school',
    status: null,
    summary:
      'A wellness platform that turns a health profile into clear scores, charts and AI insights, without sending names or emails to the AI.',
    technologies: ['React', 'Node.js', 'Express', 'PostgreSQL', 'MongoDB', 'Docker'],
    featuresTitle: 'Features',
    features: [
      'Health profile and fitness assessment',
      'BMI and a wellness score from 0 to 100',
      'Charts for weight, activity and goals',
      'AI insights and weekly summaries',
      'Google and GitHub login, with two-factor authentication',
      'Data export and privacy settings',
    ],
    image: {
      src: 'images/ndl-dashboard.webp',
      alt: 'Wellness dashboard with BMI, wellness score, goals and a weight trend chart',
    },

    motivation:
      'Health apps collect many numbers but do not always explain them. This project shows what the numbers mean for each person while keeping sensitive data private.',
    objectives: [
      'Turn health data into simple visual indicators',
      'Give personal AI insights without exposing personal data',
    ],
    role: null,
    process: [
      'Built an Express API with PostgreSQL for user data and MongoDB for AI logs',
      'Added email verification, social login and token-based sessions',
      'Removed names and emails, hashed user IDs and replaced exact ages with ranges before each AI request',
      'Added fallback answers for when the AI service is unavailable',
      'Packaged the services with Docker Compose',
    ],
    results: [
      'A full-stack application with a documented API',
      'About 90 automated backend tests, including health calculations and data anonymisation',
    ],
    lessons: [
      'Privacy is easier to protect when it is part of the architecture from the start',
      'AI features need a safe fallback when the service fails',
    ],
    gallery: [
      {
        src: 'images/ndl-dashboard.webp',
        alt: 'Wellness dashboard with BMI, wellness score, goals and a weight trend chart',
        caption: 'Dashboard with BMI, wellness score, goals and weight trend (test data)',
      },
    ],
    repository: null,
  },
  {
    slug: 'counting-calories',
    group: 'software',
    title: 'Counting Calories',
    category: 'Full-stack and AI',
    year: '2026',
    context: 'Team project, kood/Jõhvi coding school',
    status: null,
    summary:
      "An AI meal planner that builds daily and weekly plans from a recipe database, based on each person's goals, diet and allergies.",
    technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'RAG', 'Docker'],
    featuresTitle: 'Features',
    features: [
      'Daily and weekly meal plans',
      '17 dietary preferences and 12 allergies or intolerances',
      'Recipe search with adjustable servings',
      'Automatic shopping lists',
      'Nutrition charts and progress tracking',
      'Plan history with restore',
    ],
    image: {
      src: 'images/cc-recipes.webp',
      alt: 'Recipe page with a search bar, diet filters and recipe cards',
    },

    motivation:
      "This is the second part of the wellness platform that began with Numbers Don't Lie. It uses the existing health profile, so people do not have to enter their details twice.",
    objectives: [
      'Create meal plans that respect diets, allergies and calorie targets',
      'Keep the nutrition numbers reliable',
    ],
    role: null,
    process: [
      'Split the AI task into four checked steps: assessment, planning, recipe retrieval and analysis',
      'Retrieved meals from a database of more than 500 recipes using similarity search',
      'Calculated every nutrition value in code, not with AI',
      'Added fallbacks so planning continues if a step fails',
    ],
    results: [
      'A working local prototype',
      'Passed peer review: 35 criteria accepted and one bonus item partly complete',
    ],
    lessons: [
      'Several small, checked AI steps are more reliable than one large prompt',
      'Code should do the calculations, and AI should help with planning and language',
    ],
    gallery: [
      {
        src: 'images/cc-recipes.webp',
        alt: 'Recipe page with a search bar, diet filters and recipe cards',
        caption: 'Recipe search with filters for diet, calories and time',
      },
      {
        src: 'images/cc-recipe.webp',
        alt: 'Recipe for scrambled eggs with a nutrition chart, adjustable servings, ingredients and steps',
        caption: 'Recipe page with nutrition per serving and adjustable servings',
      },
    ],
    repository: null,
  },
  {
    slug: 'railcall',
    group: 'software',
    title: 'RailCall',
    category: 'Full-stack',
    year: null,
    context: null,
    status: null, // use 'Work in progress' if it is not finished
    summary:
      'A railway incident reporting application designed to help railway staff report unexpected situations and allow managers to monitor incidents.',
    technologies: ['React', 'Vite', 'Node.js', 'Express', 'SQLite'],
    featuresTitle: 'Features',
    features: [
      'Incident reporting',
      'Priority classification',
      'Manager dashboard',
      'Incident status management',
      'Notifications for urgent incidents',
    ],
    image: {
      src: 'images/railcall-dashboard.webp',
      alt: 'Manager dashboard with a red urgent alert above a table of incident reports',
    },

    motivation: null,
    objectives: null,
    role: null,
    process: null,
    results: null,
    lessons: null,
    gallery: [
      {
        src: 'images/railcall-dashboard.webp',
        alt: 'Manager dashboard with a red urgent alert above a table of incident reports',
        caption: 'Manager dashboard with a live alert for an urgent incident (sample data)',
      },
      {
        src: 'images/railcall-report.webp',
        alt: 'Incident report form with train number, location, category, priority and description',
        caption: 'Incident report form for railway staff',
      },
    ],
    repository: null,
  },
  {
    slug: 'beachside-racetrack',
    group: 'software',
    title: 'Beachside Racetrack',
    category: 'Real-time web app',
    year: '2025',
    context: 'Team project, kood/Jõhvi coding school',
    status: null,
    summary:
      'A race management system that keeps staff screens and public displays in sync in real time, from driver assignment to the final lap.',
    technologies: ['Node.js', 'JavaScript', 'Socket.IO', 'HTML and CSS'],
    featuresTitle: 'Features',
    features: [
      'Front desk: race sessions and driver assignment',
      'Race control: start, stop and flags',
      'Lap-line tracker',
      'Public leaderboard, next race and countdown screens',
      'Different user roles',
    ],
    image: {
      src: 'images/racetrack-leaderboard.webp',
      alt: 'Public leaderboard listing drivers with their laps and fastest times',
    },

    motivation:
      'During a race, staff and spectators need different information at the same moment. Each group has its own screen, and all screens follow the same live race.',
    objectives: null,
    role: null,
    process: [
      'Created separate screens for staff and for the public',
      'Used Socket.IO to send live updates to every screen',
      'Saved the race state so that data survives a server restart',
    ],
    results: null,
    lessons: null,
    gallery: [
      {
        src: 'images/racetrack-leaderboard.webp',
        alt: 'Public leaderboard listing drivers with their laps and fastest times',
        caption: 'Public leaderboard during a race (sample data)',
      },
      {
        src: 'images/racetrack-control.webp',
        alt: 'Race control screen with the next race and safety mode buttons',
        caption: 'Race control screen for the safety official',
      },
      {
        src: 'images/racetrack-front-desk.webp',
        alt: 'Front desk screen with a race session and its drivers',
        caption: 'Front desk, where drivers are assigned to cars',
      },
    ],
    repository: null,
  },
  {
    slug: 'kmdb',
    group: 'software',
    title: 'KMDB Movie API',
    category: 'Backend',
    year: '2024–2025',
    context: 'kood/Jõhvi coding school',
    status: null,
    summary:
      'A REST API for a film society that manages movies, genres and actors, with filters, validation and clear error messages.',
    technologies: ['Java', 'Spring Boot', 'JPA', 'Maven', 'SQLite'],
    featuresTitle: 'Features',
    features: [
      'Create, read, update and delete movies, genres and actors',
      'Filter movies by genre and year',
      'Link actors to several movies',
      'Input validation and error handling',
      'Postman collection for testing',
    ],
    image: null,

    motivation: 'I developed this project to practise backend development and REST API design.',
    objectives: null,
    role: null,
    process: null,
    results: null,
    lessons: null,
    gallery: [],
    repository: null,
  },
  {
    slug: 'tutoring-management',
    group: 'software',
    title: 'Tutoring Management Application',
    category: 'Web development',
    year: null,
    context: null,
    status: 'In development',
    summary:
      'A web application concept for managing teachers, students, lessons, schedules and class attendance.',
    technologies: [],
    featuresTitle: 'Potential features',
    features: [
      'Teacher profiles',
      'Student accounts',
      'Scheduling',
      'Lesson history',
      'Attendance tracking',
    ],
    image: null,

    motivation: null,
    objectives: null,
    role: null,
    process: null,
    results: null,
    lessons: null,
    gallery: [],
    repository: null,
  },
]
