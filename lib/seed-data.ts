import { importedBlogPosts } from "./imported-blog-posts";
import { studioEventLocation } from "./event-options";

export const studioInfo = {
  teacher: "Rene Johnson, NCTM",
  studioName: "Piano Studio of Rene Johnson",
  phone: "(703) 362-4699",
  email: "r@renej.us",
  area: "Cherrydale Area, Arlington, VA 22207",
  address: "3800 N 18th Street, Arlington, Virginia 22207",
  zelle: "r@renej.us or 703-362-4699"
};

export const seedBlogPosts = importedBlogPosts;

export const seedEvents = [
  {
    title: "Summer Term Piano Lessons",
    description:
      "Students are encouraged to take summer lessons to maintain skills and get a head start on Fall Festival pieces.",
    category: "Lessons",
    location: studioEventLocation.address,
    startAt: new Date("2026-06-22T14:00:00Z"),
    endAt: new Date("2026-08-20T15:00:00Z"),
    externalUrl: "",
    isPublished: true
  },
  {
    title: "Fall Tuition Due",
    description: "Fall tuition is due August 15.",
    category: "Tuition",
    location: studioEventLocation.address,
    startAt: new Date("2026-08-15T10:30:00Z"),
    endAt: new Date("2026-08-16T03:59:00Z"),
    externalUrl: "",
    isPublished: true
  },
  {
    title: "Fall Lessons",
    description: "Fall semester weekly lessons begin.",
    category: "Lessons",
    location: studioEventLocation.address,
    startAt: new Date("2026-08-31T14:00:00Z"),
    endAt: new Date("2026-12-17T16:00:00Z"),
    externalUrl: "",
    isPublished: true
  },
  {
    title: "Fall Recital",
    description: "Studio recital for private lesson students.",
    category: "Recital",
    location: studioEventLocation.address,
    startAt: new Date("2026-11-10T23:15:00Z"),
    endAt: new Date("2026-11-11T00:15:00Z"),
    externalUrl: "",
    isPublished: true
  },
  {
    title: "Theory Mastery Day",
    description: "Required written and aural theory test sponsored by Virginia State Music Teachers Association.",
    category: "Festival",
    location: studioEventLocation.address,
    startAt: new Date("2027-02-13T14:00:00Z"),
    endAt: new Date("2027-02-13T22:00:00Z"),
    externalUrl: "",
    isPublished: true
  }
];

export const seedPolicies = [
  {
    title: "Attendance and Missed Lessons",
    body:
      "Regular weekly lesson attendance is expected for school-age students. If a student is sick, please notify the studio as soon as possible and do not attend in person. A virtual lesson, swap list, recorded assignment review, or parent consultation may be available. There are no make-ups or refunds for missed lessons, class lessons, recitals, or events. Adult students may choose weekly or flexible term scheduling when availability allows.",
    sortOrder: 1
  },
  {
    title: "Tuition",
    body:
      "Tuition is paid by semester via bank transfer, with Zelle preferred. Due dates are Fall Term August 15, Winter Term January 2, Spring Term March 22, and Summer Term June 1. Tuition includes lessons, class lessons, recitals, piano maintenance, continuing education, and teacher preparation time for NVMTA events. Festival fees, competitions, and books are billed separately. Late payments are charged an additional $20, and returned checks are charged $35.",
    sortOrder: 2
  },
  {
    title: "Etiquette",
    body:
      "Please park on Oakland Street rather than in front of the house, avoid neighboring yards, and wait outside until the lesson start time and the previous student has been excused. Parents are welcome to attend young children's lessons when helpful.",
    sortOrder: 3
  },
  {
    title: "Practicing",
    body:
      "Students are expected to come fully prepared, use their assignment book daily, complete weekly theory work, and keep a daily practice record. As a guideline, students should practice at least the length of their lesson five to six days per week.",
    sortOrder: 4
  },
  {
    title: "Students Need",
    body:
      "Students need a well-maintained piano or weighted-key keyboard with pedal, short fingernails and clean hands, a metronome, and weekly theory assignments brought to each lesson.",
    sortOrder: 5
  },
  {
    title: "Summer Lessons",
    body:
      "Students are encouraged to take at least four to six summer lessons to retain skills and prepare fall music. Summer scheduling is coordinated around teacher and family travel.",
    sortOrder: 6
  },
  {
    title: "Lesson Termination",
    body:
      "Students commit to the full term, including financial responsibility for the term's tuition. Lesson termination occurs at the end of a term with 30 days notice. If moving, online lessons may continue through the end of the term.",
    sortOrder: 7
  }
];

export const seedResources = [
  {
    title: "NVMTA Event Overview",
    description: "Overview of Northern Virginia Music Teachers Association events.",
    url: "https://www.nvmta.org/event-overview/",
    category: "Festivals",
    sortOrder: 1,
    isPublished: true
  },
  {
    title: "Theory Resources for Students",
    description: "Placeholder for migrated theory worksheets, links, and student practice materials.",
    url: "https://www.rjohnsonpiano.com/",
    category: "Theory",
    sortOrder: 2,
    isPublished: true
  }
];

export const seedTestimonials = [
  {
    name: "Aphrodite M.",
    role: "Colleague",
    quote:
      "Mrs. Johnson is a wonderful, well-rounded, well-trained piano instructor and a compassionate individual who cares deeply about her students' progress and well-being.",
    sortOrder: 1,
    isPublished: true
  },
  {
    name: "Julia M.",
    role: "Parent",
    quote:
      "Rene is very conscientious in the way she teaches. She keeps high standards of musicality while helping students see their progress.",
    sortOrder: 2,
    isPublished: true
  },
  {
    name: "Payton O.",
    role: "Adult student",
    quote:
      "Her experience and passion come through in every lesson. She balances meticulous teaching with encouragement and positive feedback.",
    sortOrder: 3,
    isPublished: true
  }
];

export const seedTuitionSettings = [
  {
    termName: "Fall Term",
    dueDateLabel: "August 15",
    lessonRates: { "30": 58, "45": 82, "60": 105 },
    festivalFee: "35",
    lateFee: "20",
    bookFeePreset: "0",
    paymentInstructions: `Payment is due by bank transfer. Zelle is preferred; use ${studioInfo.zelle}.`,
    isActive: true
  },
  {
    termName: "Winter Term",
    dueDateLabel: "January 3",
    lessonRates: { "30": 58, "45": 82, "60": 105 },
    festivalFee: "35",
    lateFee: "20",
    bookFeePreset: "0",
    paymentInstructions: `Payment is due by bank transfer. Zelle is preferred; use ${studioInfo.zelle}.`,
    isActive: true
  },
  {
    termName: "Spring Term",
    dueDateLabel: "March 20",
    lessonRates: { "30": 58, "45": 82, "60": 105 },
    festivalFee: "35",
    lateFee: "20",
    bookFeePreset: "0",
    paymentInstructions: `Payment is due by bank transfer. Zelle is preferred; use ${studioInfo.zelle}.`,
    isActive: true
  },
  {
    termName: "Summer Term",
    dueDateLabel: "May 29",
    lessonRates: { "30": 58, "45": 82, "60": 105 },
    festivalFee: "35",
    lateFee: "20",
    bookFeePreset: "0",
    paymentInstructions: `Payment is due by bank transfer. Zelle is preferred; use ${studioInfo.zelle}.`,
    isActive: true
  }
];
