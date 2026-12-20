// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-articles",
          title: "Articles",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-activities-and-talks",
          title: "Activities and Talks",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/activities/";
          },
        },{id: "nav-other-materials",
          title: "Other materials",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/other-materials/";
          },
        },{id: "nav-news",
          title: "News",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/news/";
          },
        },{id: "news-new-version-of-my-arxiv-paper-quantum-invariants-and-fiberedness",
          title: 'New version of my ArXiv paper Quantum Invariants and Fiberedness.',
          description: "",
          section: "News",},{id: "news-i-was-awarded-the-2026-scott-russell-johnson-achievement-award-for-excellence-in-graduate-studies",
          title: 'I was awarded the 2026 Scott Russell Johnson Achievement Award for Excellence in...',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/scott-russell-johnson-achievement-award/";
            },},{id: "news-",
          title: '',
          description: "",
          section: "News",},{id: "news-i-posted-a-preliminary-version-of-my-proof-that-nice-knots-are-fibered",
          title: 'I posted a preliminary version of my proof that nice knots are fibered....',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/nice_knots/";
            },},{
        id: 'social-rss',
        title: 'RSS Feed',
        section: 'Socials',
        handler: () => {
          window.open("/feed.xml", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
