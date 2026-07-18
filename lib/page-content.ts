export type PageContentFieldType = "text" | "textarea";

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

export const pageContentDefinitions = [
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
        key: "backgroundEyebrow",
        label: "Background section label",
        type: "text",
        maxLength: 60,
        helper: "Short label for the professional background section.",
        defaultValue: "Professional Background"
      }
    ]
  },
  {
    key: "lessons",
    label: "Lessons",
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
