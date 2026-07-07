(function () {
  var STORAGE_KEY = "rv_site_data_v1";

  var DEFAULT_SITE_DATA = {
    organization: {
      name: "Rising Voices Rwanda",
      tagline: "Empowering Young Voices. Inspiring Future Leaders.",
      brandTagline: "Building voices, Shaping futures",
      visionStatement:
        "Every young voice deserves the opportunity to be heard, every child deserves the chance to lead, and every community grows stronger when young people are empowered with the skills to shape the future."
    },
    objectives: [
      "Empower youth with communication, leadership, and critical thinking skills through structured debate and public speaking programs.",
      "Provide access to future-ready technical education in robotics, artificial intelligence, and mental arithmetic.",
      "Build sustainable partnerships with schools, organizations, and governments across Africa to expand educational opportunities.",
      "Develop confident, ethical, and innovative young leaders who drive positive change in their communities.",
      "Create scalable, inclusive programs that reach underserved students and bridge the digital skills gap.",
      "Foster a culture of excellence, collaboration, and continuous improvement across all organizational activities."
    ],
    leadership: [
      { "name": "Uwimana Jean Pierre", "title": "Executive Director", "bio": "Provides strategic direction and organizational leadership." },
      { "name": "Mukamana Alice", "title": "Programs and Curriculum Lead", "bio": "Oversees program design, curriculum development, and quality assurance." },
      { "name": "Habarurema Eric", "title": "Partnerships and Outreach Lead", "bio": "Builds and manages relationships with schools, partners, and stakeholders." },
      { "name": "Ishimwe Diane", "title": "Volunteer and Community Engagement Lead", "bio": "Coordinates volunteer recruitment, training, and community programs." },
      { "name": "Niyonzima David", "title": "Technology and Innovation Lead", "bio": "Drives digital transformation and technology-enabled learning initiatives." }
    ],
    impactStats: [
      {
        id: "students",
        label: "Students Reached",
        value: 585,
        suffix: "+",
        description:
          "Including local and international students who have participated in Rising Voices Rwanda programs."
      },
      {
        id: "schools",
        label: "Schools Engaged",
        value: 40,
        suffix: "+",
        description: "Primary and secondary schools across Rwanda."
      },
      {
        id: "volunteers",
        label: "Volunteers & Staff",
        value: 174,
        suffix: "+",
        description:
          "Judges, coaches, protocol officers, ballot runners, system runners, outreach officers, and staff."
      },
      {
        id: "partnerships",
        label: "International Partnerships",
        value: 6,
        suffix: "",
        description:
          "Growing collaborations with organizations across Africa."
      }
    ],
    programs: [
      {
        slug: "debate-public-speaking",
        title: "Debate & Public Speaking",
        summary:
          "Developing confident communicators, persuasive speakers, ethical leaders, and critical thinkers through structured debate and public speaking education.",
        image:
          "https://images.unsplash.com/photo-1469571486292-b53601020f88?auto=format&fit=crop&w=1200&q=80",
        outcomes: [
          "Leadership and confidence building",
          "Structured argumentation and ethical persuasion",
          "Critical thinking and teamwork"
        ],
        testimonial:
          "I can now speak confidently in front of my school assembly and defend my ideas with respect."
      },
      {
        slug: "abacus-mental-math",
        title: "Abacus Mental Math",
        summary:
          "Improving concentration, memory, speed, confidence, and mathematical reasoning using internationally recognized abacus techniques.",
        image:
          "https://images.unsplash.com/photo-1509228627152-72ae9ae6848d?auto=format&fit=crop&w=1200&q=80",
        outcomes: [
          "Faster arithmetic and recall",
          "Improved concentration and cognitive agility",
          "Greater confidence in mathematics"
        ],
        testimonial:
          "Abacus classes helped me solve problems quickly and made mathematics enjoyable."
      },
      {
        slug: "robotics",
        title: "Robotics",
        summary:
          "Introducing learners to robotics, coding, engineering concepts, teamwork, creativity, and problem-solving through practical learning experiences.",
        image:
          "https://images.unsplash.com/photo-1535378917042-10a22c95931a?auto=format&fit=crop&w=1200&q=80",
        outcomes: [
          "Hands-on STEM exposure",
          "Collaborative building and design thinking",
          "Problem-solving through prototyping"
        ],
        testimonial:
          "Building a robot in teams taught me how to think, test, and improve ideas."
      },
      {
        slug: "artificial-intelligence",
        title: "Artificial Intelligence (AI)",
        summary:
          "Equipping students with foundational knowledge of AI, digital literacy, responsible technology use, and future-ready innovation skills.",
        image:
          "https://images.unsplash.com/photo-1677442135136-760c813028c0?auto=format&fit=crop&w=1200&q=80",
        outcomes: [
          "Foundational AI and digital literacy",
          "Responsible and ethical technology use",
          "Innovation mindset for future careers"
        ],
        testimonial:
          "AI sessions opened my mind to technology careers I never imagined before."
      },
      {
        slug: "non-residential-camps",
        title: "Non-Residential Camps",
        summary:
          "Holiday learning experiences combining morning communication training and afternoon technical pathways in Abacus, Robotics, or AI.",
        image:
          "https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=1200&q=80",
        outcomes: [
          "Intensive leadership and communication coaching",
          "Technical specialization pathways",
          "Balanced learning through teamwork and innovation"
        ],
        testimonial:
          "Camp gave me both confidence in speaking and practical technology skills."
      }
    ],
    partners: [
      {
        country: "Rwanda",
        organizations: [
          {
            name: "SHENMO Rwanda",
            description:
              "Supports program implementation and local education outreach.",
            website: "#",
            logoColor: "#2563eb"
          }
        ]
      },
      {
        country: "Zimbabwe",
        organizations: [
          {
            name: "High School Debate Championship (HSDC)",
            description:
              "Collaborates on debate training and competitive pathways.",
            website: "#",
            logoColor: "#059669"
          },
          {
            name: "Primary Debate Championship (PRIDC)",
            description:
              "Expands foundational debate opportunities for younger learners.",
            website: "#",
            logoColor: "#d97706"
          }
        ]
      },
      {
        country: "Kenya",
        organizations: [
          {
            name: "Golden Tongues",
            description:
              "Strengthens public speaking mentorship and regional exposure.",
            website: "#",
            logoColor: "#7c3aed"
          },
          {
            name: "Debate Circle",
            description:
              "Supports curriculum development and facilitator exchange.",
            website: "#",
            logoColor: "#0891b2"
          }
        ]
      },
      {
        country: "South Sudan",
        organizations: [
          {
            name: "Teachers Without Borders South Sudan",
            description:
              "Promotes cross-border teacher collaboration and student support.",
            website: "#",
            logoColor: "#dc2626"
          }
        ]
      },
      {
        country: "International",
        organizations: [
          {
            name: "InvestorList.com",
            description: "Global investment insights and market analysis platform supporting educational initiatives.",
            website: "https://investorlist.com",
            logoColor: "#6366f1"
          }
        ]
      }
    ],
    galleryItems: [
      { category: "Trainings", type: "instagram", title: "Building student confidence to speak up", permalink: "https://www.instagram.com/p/DaQncNuMl5T/" },
      { category: "Debate Competitions", type: "instagram", title: "Debate and public speaking in action", permalink: "https://www.instagram.com/p/DYVESkMjOPE/" },
      { category: "Workshops", type: "instagram", title: "Critical thinking and communication workshop", permalink: "https://www.instagram.com/p/DYT7aIJDKei/" },
      { category: "Non-Residential Camps", type: "instagram", title: "Holiday learning highlights", permalink: "https://www.instagram.com/reel/DX_gOnJCI89/" },
      { category: "School Visits", type: "instagram", title: "School engagement and outreach", permalink: "https://www.instagram.com/p/DX7OmgFjBez/" },
      { category: "Community Outreach", type: "instagram", title: "Community learning moments", permalink: "https://www.instagram.com/p/DXy7G-UjL32/" },
      { category: "Volunteer Activities", type: "instagram", title: "Volunteers mentoring young learners", permalink: "https://www.instagram.com/p/DXv7-k9jGfr/" },
      { category: "International Exchanges", type: "instagram", title: "Cross-border collaboration highlights", permalink: "https://www.instagram.com/p/DXrAL_XjKz7/" },
      { category: "Trainings", type: "instagram", title: "Leadership and voice development", permalink: "https://www.instagram.com/p/DXo_ylzDKIt/" },
      { category: "Debate Competitions", type: "instagram", title: "Young debaters in session", permalink: "https://www.instagram.com/p/DXksOsYDCHC/" },
      { category: "Workshops", type: "instagram", title: "Interactive student workshop", permalink: "https://www.instagram.com/p/DXb0huSDJFB/" },
      { category: "School Visits", type: "instagram", title: "Inspiring the next generation of leaders", permalink: "https://www.instagram.com/p/DXZT9xVjEFc/" }
    ],
    news: [
      {
        title: "Regional Debate Exchange Successfully Concludes",
        date: "2026-06-14",
        excerpt:
          "Students from Rwanda and neighboring countries engaged in a week of debate mentorship and cultural learning."
      },
      {
        title: "AI Foundations Program Launches in New Schools",
        date: "2026-05-28",
        excerpt:
          "Rising Voices Rwanda expanded AI learning sessions to additional partner schools."
      },
      {
        title: "Volunteers Spotlight: Mentors Driving Impact",
        date: "2026-05-02",
        excerpt:
          "Our volunteers share what motivates them and the growth they witness in learners."
      }
    ],
    events: [
      {
        title: "Youth Leadership & Debate Training",
        date: "2026-08-10",
        location: "Kigali, Rwanda",
        registrationOpen: true
      },
      {
        title: "Robotics and AI Innovation Workshop",
        date: "2026-09-05",
        location: "Musanze, Rwanda",
        registrationOpen: true
      },
      {
        title: "Partner Schools Annual Debate League",
        date: "2026-10-12",
        location: "Huye, Rwanda",
        registrationOpen: false
      }
    ],
    donateOptions: [
      { "amount": "25", "label": "Supports one student for a workshop", "tier": "Supporter" },
      { "amount": "50", "label": "Funds learning materials for a term", "tier": "Advocate" },
      { "amount": "100", "label": "Sponsors a student for a full camp", "tier": "Champion" },
      { "amount": "250", "label": "Supports multiple students in a program", "tier": "Partner" },
      { "amount": "500", "label": "Funds a school partnership program", "tier": "Benefactor" },
      { "amount": "other", "label": "Custom contribution of any size", "tier": "Friend" }
    ],
    testimonials: [
      {
        quote:
          "Rising Voices gave me the confidence to speak, lead, and dream bigger.",
        author: "Student Participant"
      },
      {
        quote:
          "Our school has seen remarkable improvement in student communication and teamwork.",
        author: "School Partner"
      },
      {
        quote:
          "Volunteering here is meaningful because we can see real growth in each learner.",
        author: "Volunteer Coach"
      }
    ],
    contact: {
      email: "risingvoices8@gmail.com",
      phone: "+250 786 201 126",
      address: "Kigali, Rwanda",
      mapsUrl: "https://maps.google.com"
    },
    social: {
      instagram: "https://www.instagram.com/risingvoices_rwanda/",
      facebook: "https://facebook.com",
      x: "https://x.com",
      whatsapp: "https://wa.me/250786201126"
    },
    socialFeed: [
      { platform: "Instagram", title: "Our students during the Youth Leadership & Debate Training in Kigali", url: "https://www.instagram.com/risingvoices_rwanda/" },
      { platform: "Instagram", title: "Non-Residential Camps: Combining debate with robotics and AI pathways", url: "https://www.instagram.com/risingvoices_rwanda/" },
      { platform: "Facebook", title: "Partner schools engagement update \u2014 new collaborations across districts", url: "https://www.facebook.com/" },
      { platform: "X", title: "Upcoming youth leadership events and registration announcements", url: "https://x.com/" },
      { platform: "Instagram", title: "Spotlight on our volunteers: mentors driving change in every session", url: "https://www.instagram.com/risingvoices_rwanda/" },
      { platform: "Instagram", title: "Abacus Mental Math sessions improving concentration and confidence", url: "https://www.instagram.com/risingvoices_rwanda/" }
    ],
    resources: [
      {
        title: "Volunteer Orientation Guide",
        type: "PDF",
        url: "#"
      },
      {
        title: "School Partnership Brief",
        type: "PDF",
        url: "#"
      },
      {
        title: "Program Calendar",
        type: "Document",
        url: "#"
      }
    ]
  };

  function clone(data) {
    if (typeof structuredClone === "function") {
      return structuredClone(data);
    }
    return JSON.parse(JSON.stringify(data));
  }

  function mergeWithDefaults(source, defaults) {
    if (Array.isArray(defaults)) {
      return Array.isArray(source) ? source : clone(defaults);
    }

    if (
      typeof defaults !== "object" ||
      defaults === null ||
      typeof source !== "object" ||
      source === null
    ) {
      return source === undefined ? clone(defaults) : source;
    }

    var merged = {};
    Object.keys(defaults).forEach(function (key) {
      merged[key] = mergeWithDefaults(source[key], defaults[key]);
    });

    Object.keys(source).forEach(function (key) {
      if (merged[key] === undefined) {
        merged[key] = source[key];
      }
    });

    return merged;
  }

  function getSiteData() {
    var raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return clone(DEFAULT_SITE_DATA);
    }

    try {
      var parsed = JSON.parse(raw);
      return mergeWithDefaults(parsed, DEFAULT_SITE_DATA);
    } catch (error) {
      return clone(DEFAULT_SITE_DATA);
    }
  }

  function setSiteData(data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }

  function resetSiteData() {
    localStorage.removeItem(STORAGE_KEY);
  }

  window.RVData = {
    storageKey: STORAGE_KEY,
    defaults: clone(DEFAULT_SITE_DATA),
    getSiteData: getSiteData,
    setSiteData: setSiteData,
    resetSiteData: resetSiteData
  };
})();
