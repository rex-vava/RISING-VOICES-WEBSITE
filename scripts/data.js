(function () {
  var STORAGE_KEY = "rv_site_data_v1";

  var DEFAULT_SITE_DATA = {
    organization: {
      name: "Rising Voices Rwanda",
      tagline: "Empowering Young Voices. Inspiring Future Leaders.",
      visionStatement:
        "Every young voice deserves the opportunity to be heard, every child deserves the chance to lead, and every community grows stronger when young people are empowered with the skills to shape the future."
    },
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
            website: "#"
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
            website: "#"
          },
          {
            name: "Primary Debate Championship (PRIDC)",
            description:
              "Expands foundational debate opportunities for younger learners.",
            website: "#"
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
            website: "#"
          },
          {
            name: "Debate Circle",
            description:
              "Supports curriculum development and facilitator exchange.",
            website: "#"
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
            website: "#"
          }
        ]
      }
    ],
    galleryItems: [
      { category: "Trainings", type: "image", title: "Leadership training session", src: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80" },
      { category: "Debate Competitions", type: "image", title: "Inter-school debate finals", src: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80" },
      { category: "Workshops", type: "image", title: "Critical thinking workshop", src: "https://images.unsplash.com/photo-1517164850305-99a3e65bb47e?auto=format&fit=crop&w=1200&q=80" },
      { category: "Non-Residential Camps", type: "image", title: "Holiday camp team challenge", src: "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=1200&q=80" },
      { category: "School Visits", type: "image", title: "School outreach day", src: "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=1200&q=80" },
      { category: "Community Outreach", type: "image", title: "Community discussion forum", src: "https://images.unsplash.com/photo-1491438590914-bc09fcaaf77a?auto=format&fit=crop&w=1200&q=80" },
      { category: "Volunteer Activities", type: "image", title: "Volunteer coaching students", src: "https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=1200&q=80" },
      { category: "International Exchanges", type: "video", title: "Regional partner highlights", src: "https://www.youtube.com/embed/2Vv-BfVoq4g" }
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
      email: "info@risingvoicesrwanda.org",
      phone: "+250 700 000 000",
      address: "Kigali, Rwanda",
      mapsUrl: "https://maps.google.com"
    },
    social: {
      instagram: "https://instagram.com",
      facebook: "https://facebook.com",
      x: "https://x.com",
      whatsapp: "https://wa.me/250700000000"
    },
    socialFeed: [
      {
        platform: "Instagram",
        title: "Highlights from debate training week",
        url: "https://instagram.com"
      },
      {
        platform: "Facebook",
        title: "Partner schools engagement update",
        url: "https://facebook.com"
      },
      {
        platform: "X",
        title: "Upcoming youth leadership events",
        url: "https://x.com"
      }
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
