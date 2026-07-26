export type PageContentFieldType = "text" | "textarea" | "list";

export type PageContentField = {
  key: string;
  label: string;
  type: PageContentFieldType;
  maxLength: number;
  helper: string;
  defaultValue: string;
};

export type PageContentDefinition = {
  key: string;
  label: string;
  path: string;
  fields: PageContentField[];
};

export const pageSectionTypes = [
  { value: "text", label: "Text section" },
  { value: "imageText", label: "Image and text" },
  { value: "cta", label: "Call to action" },
  { value: "list", label: "List section" }
] as const;

export type PageSectionType = (typeof pageSectionTypes)[number]["value"];

export const pageContentDefinitions = [
  {
    key: "home",
    label: "Home",
    path: "/",
    fields: [
      {
        key: "heroTitle",
        label: "Hero title",
        type: "textarea",
        maxLength: 90,
        helper: "Main homepage headline.",
        defaultValue: 'Piano Studio <span class="font-light">of</span><span class="block">Rene Johnson</span>'
      },
      {
        key: "heroIntro",
        label: "Hero intro",
        type: "textarea",
        maxLength: 320,
        helper: "Short homepage intro beside the piano image.",
        defaultValue:
          "Comprehensive piano instruction for school-age students and adults, with festivals, recitals, theory, technique, and musical growth woven into weekly lessons."
      },
      {
        key: "primaryCta",
        label: "Primary button",
        type: "text",
        maxLength: 40,
        helper: "Main homepage call-to-action button.",
        defaultValue: "Ask about Lessons"
      },
      {
        key: "secondaryCta",
        label: "Secondary button",
        type: "text",
        maxLength: 40,
        helper: "Secondary homepage call-to-action button.",
        defaultValue: "About René"
      },
      {
        key: "introTitle",
        label: "Intro section title",
        type: "text",
        maxLength: 120,
        helper: "Title for the homepage intro section.",
        defaultValue: "A studio built around steady progress and musical confidence."
      },
      {
        key: "introBody",
        label: "Intro section body",
        type: "textarea",
        maxLength: 620,
        helper: "One or two short paragraphs.",
        defaultValue:
          "Students read music from the beginning, build rhythm and technique through weekly assignments, practice sight-reading, improvise, study music from many eras, and perform in two to three recitals each year.\n\nThe studio participates regularly in Northern Virginia Music Teachers Association events, including theory, festivals, ensemble work, and recital opportunities."
      },
      {
        key: "introCta",
        label: "Intro button",
        type: "text",
        maxLength: 40,
        helper: "Button below the homepage intro section.",
        defaultValue: "Lesson options"
      },
      {
        key: "testimonialsEyebrow",
        label: "Testimonials label",
        type: "text",
        maxLength: 60,
        helper: "Small label above the homepage testimonials.",
        defaultValue: "What families say"
      }
    ]
  },
  {
    key: "about",
    label: "About",
    path: "/about",
    fields: [
      {
        key: "philosophyEyebrow",
        label: "Philosophy eyebrow",
        type: "text",
        maxLength: 40,
        helper: "Short label above the first About section.",
        defaultValue: "My Philosophy"
      },
      {
        key: "philosophyTitle",
        label: "Philosophy heading",
        type: "text",
        maxLength: 110,
        helper: "Aim for one strong line.",
        defaultValue: "Music should spark imagination, confidence, and lifelong joy."
      },
      {
        key: "philosophyBody",
        label: "Philosophy body",
        type: "textarea",
        maxLength: 550,
        helper: "One short paragraph works best here.",
        defaultValue:
          "I want my students to love music and find joy in creating and sharing music with others throughout their lives. I hope that it will be something that sparks their imagination as they create different sounds and tell stories through their music. I hope to instill that enjoyment with each student."
      },
      {
        key: "aboutImageUrl",
        label: "Portrait image",
        type: "text",
        maxLength: 240,
        helper: "Image path or URL for the first About image.",
        defaultValue: "/rene-johnson.jpg"
      },
      {
        key: "aboutImageAlt",
        label: "Portrait alt text",
        type: "text",
        maxLength: 120,
        helper: "Short description of the first About image.",
        defaultValue: "Rene Johnson"
      },
      {
        key: "backgroundEyebrow",
        label: "Background section label",
        type: "text",
        maxLength: 60,
        helper: "Short label for the professional background section.",
        defaultValue: "Professional Background"
      },
      {
        key: "certificationTitle",
        label: "Certification heading",
        type: "text",
        maxLength: 80,
        helper: "Heading for the first background list.",
        defaultValue: "Certification"
      },
      {
        key: "certificationItems",
        label: "Certification items",
        type: "list",
        maxLength: 420,
        helper: "One bullet per line.",
        defaultValue:
          "Nationally Certified Teacher of Music, Permanent Professional, MTNA\nOrganist, Colleague Certified, American Guild of Organists"
      },
      {
        key: "membershipsTitle",
        label: "Memberships heading",
        type: "text",
        maxLength: 80,
        helper: "Heading for the memberships list.",
        defaultValue: "Professional Memberships"
      },
      {
        key: "membershipsItems",
        label: "Membership items",
        type: "list",
        maxLength: 520,
        helper: "One bullet per line.",
        defaultValue:
          "Member of Northern Virginia Music Teachers Association (NVMTA)\nMember of Virginia Music Teachers Association (VMTA)\nMember of Music Teachers National Association (MTNA)\nMember of Virginia Federation of Music Clubs (VFMC)"
      },
      {
        key: "communityTitle",
        label: "Community heading",
        type: "text",
        maxLength: 100,
        helper: "Heading for the education and community music list.",
        defaultValue: "Education and Community Music"
      },
      {
        key: "communityItems",
        label: "Community items",
        type: "list",
        maxLength: 700,
        helper: "One bullet per line.",
        defaultValue:
          "MusicLink Teacher for over 10 years\nAccompanist for instrumentalists and vocalists\nChurch choir accompanist from 1997-2018 and 2022-present\nChurch children's music leader 2019-2020\nChurch organist 2000-present, Service Player and Colleague Certification with AGO\nB.S. in Medical Technology from Brigham Young University"
      },
      {
        key: "studioImageUrl",
        label: "Studio image",
        type: "text",
        maxLength: 240,
        helper: "Image path or URL for the first resume-section image.",
        defaultValue: "/piano-2.webp"
      },
      {
        key: "studioImageAlt",
        label: "Studio image alt text",
        type: "text",
        maxLength: 140,
        helper: "Short description of the studio image.",
        defaultValue: "Piano studio with lesson materials"
      },
      {
        key: "certificateImageUrl",
        label: "Certificate image",
        type: "text",
        maxLength: 240,
        helper: "Image path or URL for the certificate image.",
        defaultValue: "/Certificate.webp"
      },
      {
        key: "certificateImageAlt",
        label: "Certificate image alt text",
        type: "text",
        maxLength: 140,
        helper: "Short description of the certificate image.",
        defaultValue: "Framed MTNA certification"
      },
      {
        key: "resumeEyebrow",
        label: "Resume section label",
        type: "text",
        maxLength: 70,
        helper: "Small label above leadership, presentations, and publications.",
        defaultValue: "Leadership and Writing"
      },
      {
        key: "leadershipTitle",
        label: "Leadership heading",
        type: "text",
        maxLength: 80,
        helper: "Heading for the leadership list.",
        defaultValue: "Leadership and Service"
      },
      {
        key: "leadershipItems",
        label: "Leadership items",
        type: "list",
        maxLength: 1700,
        helper: "One bullet per line.",
        defaultValue:
          "2026-present VMTA State Certification Chair\n2025-present NVMTA Social Events Coordinator\n2018-2021 Webmaster for NVMTA; 2021-present regular contributor to the NVMTA blog\n2022-2025 VMTA Recording Secretary\n2013-2022 Led development of NVMTA's scheduling system (mtfest) from its inception, and served as a liaison for resolving technical issues, updating, and maintaining the site\n2019-2020 NVMTA Nomination Committee Chair\n2018 Liaison with Amadeus Orchestra to coordinate NVMTA Student Winners Performance of Concerto Competitions\n2017-2019 President of NVMTA; chaired committee to create the new nvmta.org website\n2016 Member-at-Large for NVMTA Executive Board\n2013 Honored by NVMTA as \"Most Valuable Member\" for work on mtfest\n2008-2017 Theory Mastery Co-Chair for NVMTA\nPrior to 2000 Achievement Awards Competition: Piano, Co-Chair"
      },
      {
        key: "presentationsTitle",
        label: "Presentations heading",
        type: "text",
        maxLength: 80,
        helper: "Heading for the presentations list.",
        defaultValue: "Presentations"
      },
      {
        key: "presentationsItems",
        label: "Presentation items",
        type: "list",
        maxLength: 780,
        helper: "One bullet per line.",
        defaultValue:
          "\"Engage, Inspire, Connect: Building a Vibrant Local Music Teachers' Association,\" MTNA National Conference 2026 Chicago\nCreating Camaraderie with Adult Students, to be presented at the National MTNA Conference 2025\n\"Policies That Shape Success!\" VMTA State Conference 2025 at George Mason University\nRediscovered Intermediate Level Music by Albert Rozin (1907-1987), presented at VMTA State Conference 2024\nNVMTA General Meeting Presentation 2020: Teaching Music Theory in Fun Ways with Virtual Lessons"
      },
      {
        key: "publicationsTitle",
        label: "Publications heading",
        type: "text",
        maxLength: 90,
        helper: "Heading for publications and projects.",
        defaultValue: "Publications and Projects"
      },
      {
        key: "publicationsBody",
        label: "Publications body",
        type: "textarea",
        maxLength: 1200,
        helper: "Use the editor toolbar to add links where needed.",
        defaultValue:
          "2005 \"My Road to Certification\" in American Music Teacher magazine. Rene shared her experience certifying with a non-traditional approach and encouraged other teachers to seek certification with MTNA.\n\nOctober 2022 in The American Organist Magazine, \"Potomac Organ Institute Models a Scholarship Program to Recruit Pianists.\"\n\nSpring 2024 Canadian Music Teacher's Magazine, \"Tapping into Curiosity, How Titles Can Ignite Learning,\" focused on the repertoire of Albert Rozin (1907-1987).\n\n<a href=\"https://vmta-music.org/newsletter/\">Fall 2024, Virginia Music Teachers Association Newsletter, Pedagogy Corner, \"Albert Rozin,\" p. 18-19.</a>\n\n<a href=\"https://www.albertrozin.com/contributors\">Member of production team for the albertrozin.com website, 2022-2024.</a>"
      },
      {
        key: "beyondEyebrow",
        label: "Beyond section label",
        type: "text",
        maxLength: 70,
        helper: "Small label above the final About section.",
        defaultValue: "Beyond the Studio"
      },
      {
        key: "beyondTitle",
        label: "Beyond heading",
        type: "text",
        maxLength: 130,
        helper: "Heading for the final About section.",
        defaultValue: "Music, curiosity, and a full life outside the lesson room."
      },
      {
        key: "beyondBody",
        label: "Beyond body",
        type: "textarea",
        maxLength: 480,
        helper: "Final paragraph on the About page.",
        defaultValue:
          "In addition to music, Rene's personal interests include backpacking, including DIY backpacking sewing projects, hiking, biking, travel, Spanish conversation, playing the organ, science fairs, and reading."
      }
    ]
  },
  {
    key: "lessons",
    label: "School-Age Lessons",
    path: "/lessons",
    fields: [
      {
        key: "pageEyebrow",
        label: "Page eyebrow",
        type: "text",
        maxLength: 50,
        helper: "Short label above the Lessons page title.",
        defaultValue: "Piano lessons"
      },
      {
        key: "pageTitle",
        label: "Page title",
        type: "text",
        maxLength: 110,
        helper: "Main page title. Keep it under two lines on desktop.",
        defaultValue: "Lessons shaped around steady growth, confidence, and musical joy."
      },
      {
        key: "pageIntro",
        label: "Intro paragraph",
        type: "textarea",
        maxLength: 420,
        helper: "One or two sentences. This appears below the page title.",
        defaultValue:
          "Students work with Rene on the full craft of musicianship: reading, rhythm, technique, theory, sight-reading, improvisation, collaboration, composition, and expressive repertoire."
      },
      {
        key: "heroCardTitle",
        label: "Intro card heading",
        type: "text",
        maxLength: 90,
        helper: "Heading beside the school-age lessons image.",
        defaultValue: "School-Age Lessons"
      },
      {
        key: "heroCardBody",
        label: "Intro card body",
        type: "textarea",
        maxLength: 520,
        helper: "Short description beside the school-age lessons image.",
        defaultValue:
          "Weekly private lessons for school-age students, with 30-minute lessons for ages 8 and under, plus 45- and 60-minute options. Students also participate in class lessons, recitals, and NVMTA events throughout the year, including 3-5 class lessons and 2-3 recitals."
      },
      {
        key: "heroCardCta",
        label: "Intro card button",
        type: "text",
        maxLength: 45,
        helper: "Button text for the school-age intro card.",
        defaultValue: "Ask about lessons"
      },
      {
        key: "studyEyebrow",
        label: "Study section label",
        type: "text",
        maxLength: 60,
        helper: "Small label in the blue school-age study section.",
        defaultValue: "School-Age Study"
      },
      {
        key: "studyTitle",
        label: "Study section heading",
        type: "text",
        maxLength: 140,
        helper: "Main heading in the blue school-age study section.",
        defaultValue: "Weekly lessons are supported by group learning, festivals, and recitals."
      },
      {
        key: "studyBody",
        label: "Study section body",
        type: "textarea",
        maxLength: 460,
        helper: "Paragraph in the blue school-age study section.",
        defaultValue:
          "School-age students meet weekly with Rene for instruction on all aspects of music. They are grouped by age and ability for class lessons 3-5 times each year and perform in two to three recitals annually."
      },
      {
        key: "privateEyebrow",
        label: "Private lessons label",
        type: "text",
        maxLength: 60,
        helper: "Small label above the weekly work section.",
        defaultValue: "Private Lessons"
      },
      {
        key: "privateTitle",
        label: "Private lessons heading",
        type: "text",
        maxLength: 110,
        helper: "Heading above the weekly work section.",
        defaultValue: "What students work on each week"
      },
      {
        key: "privateBody",
        label: "Private lessons body",
        type: "textarea",
        maxLength: 420,
        helper: "Paragraph above the weekly work list.",
        defaultValue:
          "Piano lessons cover all aspects of learning to play the piano. Students develop a practical foundation while learning music that helps them grow technically, creatively, and expressively."
      },
      {
        key: "privateItems",
        label: "Private lesson list",
        type: "list",
        maxLength: 720,
        helper: "One item per line.",
        defaultValue:
          "Read music from the very start\nBuild rhythm skills\nReview technique and theory through weekly assignments\nPractice sight-reading at every lesson\nImprovise using sight-reading, technique, and theory skills\nLearn music from all eras\nExplore collaboration and composition\nPrepare for upcoming performances and festivals"
      },
      {
        key: "classLessonsTitle",
        label: "Class lessons heading",
        type: "text",
        maxLength: 80,
        helper: "Heading for the class lessons section.",
        defaultValue: "Class Lessons"
      },
      {
        key: "classLessonsBody",
        label: "Class lessons body",
        type: "textarea",
        maxLength: 680,
        helper: "Paragraphs for the class lessons section.",
        defaultValue:
          "Class lessons give students a chance to make friends, share music, play games, practice performing for a friendly audience, learn music history, prepare for theory exams, listen to professional recordings, and build skills that support their private study.\n\nClasses are formed with age and ability in mind and meet on Saturday afternoons 3-5 times during the school year."
      },
      {
        key: "recitalsTitle",
        label: "Recitals heading",
        type: "text",
        maxLength: 80,
        helper: "Heading for the recitals section.",
        defaultValue: "Recitals"
      },
      {
        key: "recitalsBody",
        label: "Recitals body",
        type: "textarea",
        maxLength: 240,
        helper: "Intro paragraph for the recitals section.",
        defaultValue: "Students in Rene’s studio participate in two to three recitals each year. All students are expected to participate."
      },
      {
        key: "recitalItems",
        label: "Recital list",
        type: "list",
        maxLength: 680,
        helper: "One recital per line. Use: Label | Description",
        defaultValue:
          "Fall | Late October or early November for all private lesson students, usually with one contemporary and one historical memorized piece.\nWinter | For students participating in Bach/Baroque Festival/Competition or preparing music by Bach or another Baroque composer.\nSpring | Late spring recital for all private lesson students with varied repertoire."
      },
      {
        key: "festivalsEyebrow",
        label: "Festivals label",
        type: "text",
        maxLength: 60,
        helper: "Small label above the festivals section.",
        defaultValue: "Festivals"
      },
      {
        key: "festivalsTitle",
        label: "Festivals heading",
        type: "text",
        maxLength: 130,
        helper: "Heading for the festivals section.",
        defaultValue: "NVMTA events help students prepare, perform, and grow."
      },
      {
        key: "festivalItems",
        label: "Festival list",
        type: "list",
        maxLength: 1300,
        helper: "One festival per line. Use: Label | Description",
        defaultValue:
          "Fall Festival (optional) | emphasizes Contemporary music. I usually register the top 10 best prepared students for this event.\nTheory Mastery Day | has graded tests up to level 12. These are provided from VMTA and required for all of my students except for primer level.\nBach/Baroque Festival/Competition | is for music by Bach or other composers who lived from 1600-1750. This is an option usually after at least three years of piano study and by invitation.\nComposition Contests | One of the NVMTA Composition contest winners is chosen each year to have their piece orchestrated by the McLean Symphony. There are also some $$ prizes. I also encourage students to participate in the PTA Reflections Contest.\nSonata Festival | is sponsored by NVMTA and is held in the Spring. I usually register the top 10 best prepared students for this event. (optional)"
      }
    ]
  },
  {
    key: "adultLessons",
    label: "Adult Lessons",
    path: "/lessons/adults",
    fields: [
      {
        key: "pageEyebrow",
        label: "Page eyebrow",
        type: "text",
        maxLength: 60,
        helper: "Short label above the adult lessons page title.",
        defaultValue: "Adult piano lessons"
      },
      {
        key: "pageTitle",
        label: "Page title",
        type: "text",
        maxLength: 120,
        helper: "Main adult lessons page title.",
        defaultValue: "A thoughtful place to begin, return, or keep growing."
      },
      {
        key: "pageIntro",
        label: "Intro copy",
        type: "textarea",
        maxLength: 950,
        helper: "Intro paragraphs under the adult lessons title.",
        defaultValue:
          "If this is a lifetime goal of yours or you want a new hobby or something challenging or different in your life, now is a great time to take lessons as an adult. We will cover all aspects of music instruction from beginning to early advanced and it will be personalized to you. Adults are welcome to participate in recitals, but it is not required. All of the adults in the studio gather about twice a year to play for and encourage each other. Themes are chosen by the students and then we develop a program.\n\nEarly morning hours before work are available or lesson times during the work or school day. Much research is available about the cognitive benefits of music study—-and of course, there is much joy in making music!"
      },
      {
        key: "studyEyebrow",
        label: "Study section label",
        type: "text",
        maxLength: 60,
        helper: "Small label beside the adult lessons image.",
        defaultValue: "Adult Study"
      },
      {
        key: "studyTitle",
        label: "Study section heading",
        type: "text",
        maxLength: 130,
        helper: "Heading beside the adult lessons image.",
        defaultValue: "Lessons shaped around your goals, pace, and musical interests."
      },
      {
        key: "studyCta",
        label: "Study section button",
        type: "text",
        maxLength: 45,
        helper: "Button text beside the adult lessons image.",
        defaultValue: "Ask about adult lessons"
      },
      {
        key: "privateEyebrow",
        label: "Private lessons label",
        type: "text",
        maxLength: 60,
        helper: "Small label above the weekly work section.",
        defaultValue: "Private Lessons"
      },
      {
        key: "privateTitle",
        label: "Private lessons heading",
        type: "text",
        maxLength: 110,
        helper: "Heading above the adult weekly work section.",
        defaultValue: "What students work on each week"
      },
      {
        key: "privateBody",
        label: "Private lessons body",
        type: "textarea",
        maxLength: 320,
        helper: "Paragraph above the adult weekly work list.",
        defaultValue:
          "Adult lessons are tailored to each student. Some adults want a steady weekly routine, while others prefer flexible or every-other-week lessons."
      },
      {
        key: "privateItems",
        label: "Private lesson list",
        type: "list",
        maxLength: 720,
        helper: "One item per line.",
        defaultValue:
          "Read music with confidence\nBuild rhythm skills\nDevelop technique that supports comfortable playing\nPractice sight-reading\nStudy theory in practical, musical ways\nChoose repertoire that fits your goals\nPrepare music for informal adult gatherings"
      }
    ]
  },
  {
    key: "events",
    label: "Calendar",
    path: "/events",
    fields: [
      {
        key: "pageEyebrow",
        label: "Page eyebrow",
        type: "text",
        maxLength: 50,
        helper: "Short label above the Calendar page title.",
        defaultValue: "Studio dates"
      },
      {
        key: "pageTitle",
        label: "Page title",
        type: "text",
        maxLength: 100,
        helper: "Main calendar heading.",
        defaultValue: "Important dates organized by studio term."
      },
      {
        key: "pageIntro",
        label: "Intro paragraph",
        type: "textarea",
        maxLength: 280,
        helper: "Brief instructions for families.",
        defaultValue: "Use this list to review upcoming lessons, tuition dates, recitals, festivals, and other studio events."
      }
    ]
  },
  {
    key: "tuition",
    label: "Tuition Hub",
    path: "/tuition",
    fields: [
      {
        key: "pageEyebrow",
        label: "Page eyebrow",
        type: "text",
        maxLength: 40,
        helper: "Short label above the Tuition page title.",
        defaultValue: "Tuition"
      },
      {
        key: "pageTitle",
        label: "Page title",
        type: "text",
        maxLength: 80,
        helper: "Main heading for the tuition chooser page.",
        defaultValue: "Choose a payment calculator."
      }
    ]
  },
  {
    key: "contact",
    label: "Contact",
    path: "/contact",
    fields: [
      {
        key: "pageTitle",
        label: "Page title",
        type: "text",
        maxLength: 70,
        helper: "Main Contact page heading.",
        defaultValue: "Contact Rene"
      }
    ]
  },
  {
    key: "policies",
    label: "Studio Policies",
    path: "/policies",
    fields: [
      {
        key: "pageTitle",
        label: "Page title",
        type: "text",
        maxLength: 70,
        helper: "Main Studio Policies page heading.",
        defaultValue: "Studio Policies"
      }
    ]
  }
] satisfies PageContentDefinition[];

export function getPageContentDefinition(pageKey: string) {
  return pageContentDefinitions.find((definition) => definition.key === pageKey);
}

export function getPageContentDefaults(pageKey: string) {
  const definition = getPageContentDefinition(pageKey);
  return Object.fromEntries((definition?.fields ?? []).map((field) => [field.key, field.defaultValue]));
}
