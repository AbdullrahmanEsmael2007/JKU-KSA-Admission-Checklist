import type { Section } from '../types';

export const checklistData: Section[] = [
  {
    id: 'application-process',
    title: 'University Application Process',
    description: 'Steps to apply for the Bachelor of Computer Science at JKU.',
    tasks: [
      {
        id: 'create-account',
        title: 'Create JKU Account',
        description: 'Register at JKU via MyAdmission portal. Choose "Bachelor’s – Computer Science".',
        links: [
          { label: 'MyAdmission Portal', url: 'https://account.jku.at' },
          { label: 'JKU Account Registration Guide', url: 'https://www.jku.at/en/degree-programs/students/start-your-studies/admission/register-to-enroll/' }
        ]
      },
      {
        id: 'select-program',
        title: 'Select Program & Submit',
        description: 'Log into MyAdmission, select Computer Science (BSc) and submit application. Note: Taught in German (B2).',
        links: [
          { label: 'CS Program Details', url: 'https://www.jku.at/en/degree-programs/types-of-degree-programs/bachelors-degree-programs/ba-computer-science/' }
        ]
      },
      {
        id: 'upload-docs',
        title: 'Upload Required Documents',
        description: 'Upload PDF scans of Passport, Secondary School Certificate & Transcripts, and Photo.',
        subtasks: [
          { id: 'upload-passport', title: 'Passport (scanned color, full name, signature)', links: [] },
          { id: 'upload-school-cert', title: 'Secondary School Certificate & Transcripts (Saudi)', links: [] },
          { id: 'upload-photo', title: 'Passport-style Photo (JPEG)', links: [] }
        ]
      },
      {
        id: 'check-deadlines',
        title: 'Check Deadlines',
        description: 'EU/EEA deadline for WS is Sept 5. International processing takes longer, apply early (July).',
        links: [
          { label: 'JKU Academic Calendar', url: 'https://www.jku.at/en/degree-programs/students/start-your-studies/academic-calendar/' }
        ]
      }
    ]
  },
  {
    id: 'document-prep',
    title: 'Document Preparation',
    description: 'Prepare hard copies and legalizations.',
    tasks: [
      {
        id: 'gather-docs',
        title: 'Gather Original Documents',
        description: 'Ensure you have all original certificates and transcripts.',
        subtasks: [
          { id: 'doc-school', title: 'Secondary School Leaving Certificate & Full Transcript', links: [] },
          { id: 'doc-passport', title: 'Valid Passport', links: [] },
          { id: 'doc-photo', title: 'Passport-size Photo (JPEG)', links: [] }
        ]
      },
      {
        id: 'saudi-legalization',
        title: 'Saudi Legalization Process',
        description: 'Attest documents in KSA before Austrian verification.',
        subtasks: [
          { id: 'attest-moe', title: 'Attest by Saudi Ministry of Education', links: [] },
          { id: 'attest-mofa', title: 'Attest by Saudi Ministry of Foreign Affairs', links: [] },
          { id: 'verify-embassy', title: 'Verify at Austrian Embassy (Riyadh)', links: [{ label: 'Austrian Embassy Riyadh', url: 'https://www.bmeia.gv.at/en/austrian-embassy-riyadh/' }] }
        ]
      },
      {
        id: 'translations',
        title: 'Certified Translations',
        description: 'Translate Arabic documents to German/English by a court-sworn translator AFTER legalization.',
        links: [
          { label: 'Find Court-Sworn Translator', url: 'https://www.gerichtsdolmetscher.at/' }
        ]
      }
    ]
  },
  {
    id: 'language-reqs',
    title: 'Language Requirements',
    description: 'German B2 proficiency is required.',
    tasks: [
      {
        id: 'german-cert',
        title: 'German Language Certificate',
        description: 'Submit ÖSD or Goethe certificate (min A2 for app, B2 for enrollment).',
        links: [
          { label: 'JKU German Courses', url: 'https://www.jku.at/en/degree-programs/students/start-your-studies/preparation-courses/german-courses/' }
        ]
      },
      {
        id: 'english-check',
        title: 'English Proficiency',
        description: 'Not strictly required for this German-taught program, but good to have.',
        isCompleted: true
      }
    ]
  },
  {
    id: 'after-submission',
    title: 'After Submission',
    description: 'Wait for processing and handle acceptance.',
    tasks: [
      {
        id: 'check-status',
        title: 'Check Application Status',
        description: 'Regularly check MyAdmission portal. Processing takes 2-3 months.',
        links: [
          { label: 'MyAdmission Portal', url: 'https://account.jku.at' }
        ]
      },
      {
        id: 'receive-letter',
        title: 'Receive Admission Letter',
        description: 'Read "Zulassungsbescheid" carefully for conditions.',
        links: []
      }
    ]
  },
  {
    id: 'preparing-move',
    title: 'Preparing to Move',
    description: 'Accommodation, travel, and logistics.',
    tasks: [
      {
        id: 'housing',
        title: 'Secure Accommodation',
        description: 'Apply to JKU dorms or look for flats.',
        links: [
          { label: 'JKU Student Residences', url: 'https://www.jku.at/en/campus/services/living/' },
          { label: 'ÖH Housing Exchange', url: 'https://oeh.jku.at/boerse/wohnungsboerse' }
        ]
      },
      {
        id: 'travel',
        title: 'Book Travel',
        description: 'Book flight to Austria. Prepare parental consent if under 18.',
        links: []
      }
    ]
  },
  {
    id: 'final-setup',
    title: 'Final Setup After Arrival',
    description: 'Registration and campus setup.',
    tasks: [
      {
        id: 'meldezettel',
        title: 'Register Residency (Meldezettel)',
        description: 'Register within 3 days of arrival at Linz Meldeamt.',
        links: [
          { label: 'Meldezettel Form', url: 'https://www.linz.at/serviceguide/viewchapter.php?chapter_id=122220' }
        ]
      },
      {
        id: 'enrollment',
        title: 'Finalize Enrollment',
        description: 'Visit Admissions Office with originals, pay ÖH fee.',
        links: []
      },
      {
        id: 'student-id',
        title: 'Get JKU Card & EduID',
        description: 'Pick up student ID and set up IT services.',
        links: [
          { label: 'JKU IT Services', url: 'https://help.jku.at/im/en' }
        ]
      }
    ]
  }
];
