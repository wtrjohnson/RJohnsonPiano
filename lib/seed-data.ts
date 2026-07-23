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

export const seedBlogPosts = importedBlogPosts.map((post) => ({
  ...post,
  tags: ""
}));

const theoryPrepDescription =
  "Activities for these class lessons will be planned to help students prepare for the State Theory tests in February. Classes are based on theory test level so students should plan to come at their assigned time.\n\n12:30-1:00 p.m. Preparatory Level: Hana, Mati\n\n1:00-1:45 p.m. Level 1A and 1B: Cecilia, Paul\n\nLevel 2A and 2B:\n\n2:00-2:45 p.m. Group 1: Anagrace, Charlotte B, Liesel, Charlotte H\n\n2:45-3:30 p.m. Group 2: Kiyan, James, Everett, Jeffrey, Simon\n\nLevel 3A and 3B: 3:45-4:30 p.m. Jasper, Brooks, Michael, Cole\n\nLevel 4:\n\n4:30-5:15 p.m. Group 1: Anabella, Avie, Max, Seth\n\n5:15-6:00 p.m. Group 2: Amara, Bailey, Ishaan, Kyla\n\nLevel 5/6, 6:15-7:00 p.m. Leo, Sloan, Sammy";

export const seedEvents = [
  event("Summer Term Piano Lessons", "Lessons", "2026-06-22T10:00:00-04:00", "2026-08-20T11:00:00-04:00", "I will email a signup genius for summer term lessons on April 29. Please complete the form by May 6 for first priority on scheduling. The schedule allows for flexibility for travel. Students are encouraged to take some lessons during the summer to maintain skills and to get a head start on fall festival pieces."),
  event("Studio Closed", "Studio", "2026-07-29T11:30:00-04:00", "2026-08-04T12:30:00-04:00"),
  event("Fall Tuition Due August 15", "Tuition", "2026-08-15T06:30:00-04:00", "2026-08-15T23:59:00-04:00", "Fall tuition is due August 15."),
  event("Studio Closed", "Studio", "2026-08-21T10:00:00-04:00", "2026-08-28T11:00:00-04:00"),
  event("Fall Lessons", "Lessons", "2026-08-31T10:00:00-04:00", "2026-12-17T11:00:00-05:00", "Fall semester weekly lessons begin."),
  event("Studio Closed", "Studio", "2026-09-10T06:00:00-04:00", "2026-09-15T19:00:00-04:00"),
  event("Trio Rehearsals", "Class Lessons", "2026-10-19T06:30:00-04:00", "2026-10-20T19:30:00-04:00", "Trio Rehearsals will take the place of regular lessons this week. Parents are invited to listen for the last five minutes. I have a few books to loan. You can sign up here.\n\nGroup 1 Monday, October 19, 4:30-5:00 p.m.\nGrand Trios Book 1, Clapping Tune, by Melody Bober\nHana (high), Matilde (middle), Hyejin (Hana's mom) (low)\n\nGroup 2 Tuesday, October 20, 4:15-5:00 p.m.\nGrand Trios Book 1, Sailing Open Waters by Melody Bober\nCecilia (high), Paul (middle), Rene (low)\n\nGroup 3 Tuesday, October 20, 5:00-5:45 p.m.\nGrand Trios Book 3, Blueberry Blues by Melody Bober\nAnagrace (high), Charlotte B (middle), Kiyan (low)\n\nGroup 4 Monday, October 19, 5:00-5:45 p.m.\nGrand Trios Book 3, Uno Dos Tres Quatro by Melody Bober\nJames (low), Jasper (middle), Liesel (high)\n\nGroup 5 Tuesday, October 19, 5:45-6:30 p.m.\nThe Bluegrass Fiddlers by Margaret Goldston\nEverett (middle), Brooks (middle), Charlotte H (high), Michael O (low), Chris (Everett's dad) (high), Rene (low)\n\nGroup 6 Monday, October 19, 5:45-6:30 p.m.\nGrand Trios Book 4, Unsolved Mystery, by Melody Bober\nCole (middle), Anabella (middle), Avie (low), Max (high), Seth (low), Rene (high)\n\nGroup 7 Tuesday, October 20, 6:30-7:15 p.m.\nGrand Trios Book 5, Chilly Nor'easter, by Melody Bober\nBailey (high), Amara (middle), Kyla (low), Ishaan (middle), Simon (low), Rene (high)\n\nGroup 8 Monday, October 19, 6:30-7:15 p.m.\nGrand Trios Book 6 Tarantella in dm by Melody Bober\nLeo (middle), Jeffrey (low), Sammy (middle), Sloan (high), Rene (low)"),
  event("Virginia State Music Teachers Conference-studio closed", "Studio", "2026-10-22T06:30:00-04:00", "2026-10-24T19:30:00-04:00"),
  event("Fall Recital", "Recital", "2026-11-10T19:15:00-05:00", "2026-11-10T20:15:00-05:00", "Studio recital for private lesson students."),
  event("Fall Recital", "Recital", "2026-11-13T19:15:00-05:00", "2026-11-13T20:15:00-05:00", "Studio recital for private lesson students."),
  event("NVMTA Fall Festival", "Festival", "2026-11-14T09:00:00-05:00", "2026-11-14T17:00:00-05:00"),
  event("VA State Theory Test Prep Day--Class Lessons", "Class Lessons", "2026-12-05T12:30:00-05:00", "2026-12-05T18:00:00-05:00", theoryPrepDescription),
  event("VA State Theory Test Prep Day--Class Lessons", "Class Lessons", "2027-01-09T12:30:00-05:00", "2027-01-09T19:00:00-05:00", theoryPrepDescription),
  event("VA Sample Test #1", "Class Lessons", "2027-01-13T06:00:00-05:00", "2027-01-21T19:00:00-05:00", "The first test will be a take-home test. It is closed book. But there is not a time limit. You are on your honor. Tests must be returned to me by Thursday, January 21 at 6 p.m. so that I can grade them and provide feedback at the following lessons. I will be available for questions on Wednesday evening, January 20 from 6:45-7:45 p.m., most likely Zoom. More details later."),
  event("Sample Test #2", "Class Lessons", "2027-01-30T12:00:00-05:00", "2027-01-30T19:00:00-05:00", "Students will take sample theory test #2 at my house.\n\nActivities for these class lessons will be planned to help students prepare for the State Theory tests in February. Classes are based on theory test level so students should plan to come at their assigned time.\n\n12:30-1:00 p.m. Preparatory Level: Hana, Mati\n\n1:00-1:30 p.m. Level 1A and 1B: Cecilia, Paul\n\nLevel 2A and 2B: during the overlap time, we will do the listening questions\n\n1:30-2:30 p.m. Group 1: Anagrace, Charlotte B, Liesel, Charlotte H\n\n2:15-3:15 p.m. Group 2: Kiyan, James, Everett, Jeffrey, Simon\n\nLevel 3A and 3B: 3:30-4:30 p.m. Jasper, Brooks, Michael, Cole\n\nLevel 4: during the overlap time, we will do the listening questions\n\n4:30-5:30 p.m. Group 1: Anabella, Avie, Max, Seth\n\n5:15-6:15 p.m. Group 2: Amara, Bailey, Ishaan, Kyla\n\nLevel 5/6, 6:15-7:15 p.m. Leo, Sloan, Sammy"),
  event("Theory Mastery Day (VMTA)", "Festival", "2027-02-13T09:00:00-05:00", "2027-02-13T17:00:00-05:00", "This event is required for all students. It is a written and aural theory test sponsored by Virginia State Music Teachers Association."),
  event("Bach/Baroque Recital", "Recital", "2027-02-16T19:15:00-05:00", "2027-02-16T20:15:00-05:00"),
  event("Bach/Baroque Recital", "Recital", "2027-02-19T19:15:00-05:00", "2027-02-19T20:15:00-05:00"),
  event("Bach/Baroque NVMTA Festival and Competition", "Festival", "2027-02-20T09:00:00-05:00", "2027-02-20T17:00:00-05:00"),
  event("MTNA National Conference", "Studio", "2027-04-02T06:00:00-04:00", "2027-04-06T19:00:00-04:00"),
  event("Trio Rehearsals", "Class Lessons", "2027-04-08T07:00:00-04:00", "2027-04-09T20:00:00-04:00", "Trio Rehearsals will take the place of regular lessons this week."),
  event("Sonata Recital", "Recital", "2027-05-11T19:15:00-04:00", "2027-05-11T20:15:00-04:00"),
  event("Sonata Recital", "Recital", "2027-05-14T19:15:00-04:00", "2027-05-14T20:15:00-04:00"),
  event("Sonata Festival (NVMTA Festival and Competition)", "Festival", "2027-05-15T09:00:00-04:00", "2027-05-15T17:00:00-04:00"),
  event("Fall Recital", "Recital", "2027-11-09T19:15:00-05:00", "2027-11-09T20:15:00-05:00", "Studio recital for private lesson students."),
  event("Fall Recital", "Recital", "2027-11-12T19:15:00-05:00", "2027-11-12T20:15:00-05:00", "Studio recital for private lesson students."),
  event("Bach/Baroque Recital", "Recital", "2028-02-15T19:15:00-05:00", "2028-02-15T20:15:00-05:00"),
  event("Bach/Baroque Recital", "Recital", "2028-02-18T19:15:00-05:00", "2028-02-18T20:15:00-05:00"),
  event("Sonata Recital", "Recital", "2028-05-09T19:15:00-04:00", "2028-05-09T20:15:00-04:00"),
  event("Sonata Recital", "Recital", "2028-05-12T19:15:00-04:00", "2028-05-12T20:15:00-04:00"),
  event("Fall Recital", "Recital", "2028-11-07T19:15:00-05:00", "2028-11-07T20:15:00-05:00", "Studio recital for private lesson students."),
  event("Fall Recital", "Recital", "2028-11-10T19:15:00-05:00", "2028-11-10T20:15:00-05:00", "Studio recital for private lesson students.")
];

function event(title: string, category: string, startAt: string, endAt: string, description = "") {
  return {
    title,
    description,
    category,
    location: studioEventLocation.address,
    startAt: new Date(startAt),
    endAt: new Date(endAt),
    externalUrl: "",
    isPublished: true
  };
}

export const seedPolicies = [
  {
    title: "Attendance and Missed Lessons",
    body:
      "Regular weekly lesson attendance is expected for school-age students.\n\nIf a student is sick, please notify the studio as soon as possible and do not attend in person. A virtual lesson, swap list, recorded assignment review, or parent consultation may be available.\n\nThere are no make-ups or refunds for missed lessons, class lessons, recitals, or events. Adult students may choose weekly or flexible term scheduling when availability allows.",
    sortOrder: 1
  },
  {
    title: "Tuition",
    body:
      "Tuition is paid by semester via bank transfer, with Zelle preferred.\n\nDue dates are Fall Term August 15, Winter Term January 3, Spring Term March 20, and Summer Term May 29.\n\nTuition includes lessons, class lessons, recitals, piano maintenance, continuing education, and teacher preparation time for NVMTA events. Festival fees, competitions, and books are billed separately.\n\nLate payments are charged an additional $20, and returned checks are charged $35.",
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
    title: "Theory Resources for Students",
    description: "Placeholder for migrated theory worksheets, links, and student practice materials.",
    url: "https://www.rjohnsonpiano.com/",
    category: "Theory",
    sortOrder: 1,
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
