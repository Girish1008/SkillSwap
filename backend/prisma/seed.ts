import {
  PrismaClient,
  Role,
  SkillType,
  ProficiencyLevel,
  TeachingMode,
  DayOfWeek,
  RequestStatus,
  SessionStatus,
  ReportStatus
} from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

// ---------------------------------------------------------------------------
// 1. TAMIL NADU COLLEGES MASTER
// ---------------------------------------------------------------------------
interface CollegeSeed {
  name: string;
  city: string;
  emailDomain: string;
}

const COLLEGES_DATA: CollegeSeed[] = [
  {
    name: 'College of Engineering, Guindy (CEG), Anna University',
    city: 'Chennai',
    emailDomain: 'ceg.annauniv.edu'
  },
  {
    name: 'Madras Institute of Technology (MIT), Anna University',
    city: 'Chennai',
    emailDomain: 'mitindia.edu'
  },
  {
    name: 'SSN College of Engineering',
    city: 'Chennai',
    emailDomain: 'ssn.edu.in'
  },
  {
    name: 'PSG College of Technology',
    city: 'Coimbatore',
    emailDomain: 'psgtech.ac.in'
  },
  {
    name: 'Coimbatore Institute of Technology (CIT)',
    city: 'Coimbatore',
    emailDomain: 'cit.edu.in'
  },
  {
    name: 'Thiagarajar College of Engineering (TCE)',
    city: 'Madurai',
    emailDomain: 'tce.edu'
  },
  {
    name: 'National Institute of Technology (NIT Trichy)',
    city: 'Tiruchirappalli',
    emailDomain: 'nitt.edu'
  },
  {
    name: 'SASTRA Deemed University',
    city: 'Thanjavur',
    emailDomain: 'sastra.edu'
  },
  {
    name: 'Government College of Technology (GCT)',
    city: 'Coimbatore',
    emailDomain: 'gct.ac.in'
  },
  {
    name: 'Vellore Institute of Technology (VIT Chennai)',
    city: 'Chennai',
    emailDomain: 'vit.ac.in'
  }
];

// ---------------------------------------------------------------------------
// 2. SKILLS MASTER DIRECTORY (25+ Reusable Skills)
// ---------------------------------------------------------------------------
interface SkillSeed {
  name: string;
  category: string;
  description: string;
}

const SKILLS_DATA: SkillSeed[] = [
  // Programming & Tech
  { name: 'Python', category: 'Programming & Tech', description: 'Core syntax, OOP, scripting, data manipulation, and automation.' },
  { name: 'Web Development', category: 'Programming & Tech', description: 'Modern responsive frontend development with HTML5, CSS3, and modern JavaScript.' },
  { name: 'React.js', category: 'Programming & Tech', description: 'Declarative component architecture, custom hooks, and state management.' },
  { name: 'Node.js', category: 'Programming & Tech', description: 'Backend REST API engineering with Express, middleware, and async runtimes.' },
  { name: 'C++', category: 'Programming & Tech', description: 'Competitive programming, STL data structures, memory management, and pointers.' },
  { name: 'Java', category: 'Programming & Tech', description: 'Enterprise OOP principles, multithreading, collections, and Spring basics.' },
  { name: 'DSA & Algorithms', category: 'Programming & Tech', description: 'Trees, graphs, dynamic programming, sorting, and complexity analysis.' },
  { name: 'Flutter', category: 'Programming & Tech', description: 'Cross-platform mobile application development with Dart and widget trees.' },
  { name: 'SQL & Databases', category: 'Programming & Tech', description: 'Relational database schema modeling, queries, joins, indexes, and transactions.' },
  { name: 'Rust', category: 'Programming & Tech', description: 'Memory-safe systems programming, ownership model, and concurrency.' },

  // Data Science & AI
  { name: 'Machine Learning', category: 'Data Science & AI', description: 'Supervised/unsupervised algorithms, scikit-learn, and feature engineering.' },
  { name: 'Deep Learning', category: 'Data Science & AI', description: 'Neural networks, PyTorch, backpropagation, and CNN architectures.' },
  { name: 'Data Analysis', category: 'Data Science & AI', description: 'Exploratory data analysis, Pandas, NumPy, data cleaning, and Matplotlib.' },
  { name: 'Computer Vision', category: 'Data Science & AI', description: 'OpenCV image processing, object detection, and visual models.' },
  { name: 'Natural Language Processing', category: 'Data Science & AI', description: 'Text tokenization, transformers, LLM prompt engineering, and embeddings.' },

  // Design & Creative
  { name: 'UI/UX Design', category: 'Design & Creative', description: 'User-centered design thinking, wireframing, heuristic evaluation, and prototypes.' },
  { name: 'Figma', category: 'Design & Creative', description: 'Auto-layout, design tokens, interactive components, and vector networks.' },
  { name: 'Video Editing', category: 'Design & Creative', description: 'Pacing, narrative editing, color correction, and audio mastering.' },
  { name: 'Premiere Pro', category: 'Design & Creative', description: 'Multi-cam editing, timeline workflows, keyframing, and exporting.' },
  { name: 'Motion Graphics', category: 'Design & Creative', description: 'After Effects typography, kinetic animations, and title cards.' },
  { name: 'Blender 3D', category: 'Design & Creative', description: '3D polygonal modeling, UV unwrapping, materials, and lighting.' },

  // Academics & Core Engineering
  { name: '3D Modeling (CAD)', category: 'Academics & Core Engineering', description: 'SolidWorks, Autodesk Fusion parametric modeling, and assemblies.' },
  { name: 'Circuit Design (VLSI)', category: 'Academics & Core Engineering', description: 'Digital circuit simulation, Verilog HDL, and breadboard prototyping.' },
  { name: 'Engineering Mathematics', category: 'Academics & Core Engineering', description: 'Linear algebra, calculus, differential equations, and probability.' },
  { name: 'Embedded Systems', category: 'Academics & Core Engineering', description: 'Arduino, ESP32 microcontrollers, GPIO interfacing, and sensors.' },

  // Business & Communication
  { name: 'Digital Marketing', category: 'Business & Communication', description: 'SEO optimization, content strategy, email marketing, and growth analytics.' },
  { name: 'Public Speaking', category: 'Business & Communication', description: 'Overcoming stage fright, articulation, pacing, and persuasive pitching.' },
  { name: 'Content Writing', category: 'Business & Communication', description: 'Technical copywriting, SEO articles, storytelling, and ghostwriting.' },
  { name: 'Spoken English', category: 'Business & Communication', description: 'Conversational fluency, vocabulary expansion, and campus interview readiness.' }
];

const DEPARTMENTS = [
  'Computer Science and Engineering',
  'Information Technology',
  'Artificial Intelligence & Data Science',
  'Electronics and Communication',
  'Electrical and Electronics',
  'Mechanical Engineering',
  'Civil Engineering',
  'Biotechnology',
  'Media Sciences & Communication',
  'Management Studies (MBA)'
];

const FIRST_NAMES = [
  'Arun', 'Priya', 'Karthik', 'Sneha', 'Aditya', 'Meera', 'Rohan', 'Divya',
  'Naveen', 'Ananya', 'Vijay', 'Deepika', 'Siddharth', 'Pooja', 'Harish',
  'Kavitha', 'Suresh', 'Swetha', 'Manoj', 'Sandhya', 'Gautam', 'Keerthana',
  'Vignesh', 'Preethi', 'Ashwin', 'Varsha', 'Raghav', 'Lakshmi', 'Aravind',
  'Pavithra', 'Sanjay', 'Ramya', 'Kishore', 'Nandhini', 'Ajay', 'Aishwarya',
  'Dinesh', 'Lavanya', 'Pradeep', 'Saranya', 'Ganesh', 'Malathi', 'Barath',
  'Revathi', 'Madhan', 'Gayathri', 'Vimal', 'Shalini', 'Kabilan', 'Nithya',
  'Sathish', 'Janani', 'Kalyan', 'Dharani', 'Balaji'
];

const LAST_INITIALS = ['K.', 'S.', 'V.', 'R.', 'M.', 'P.', 'T.', 'A.', 'B.', 'N.', 'G.', 'D.'];

const AVATARS = [
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=250',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=250',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=250',
  'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=250',
  'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=250',
  'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=250',
  'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=250',
  'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=250',
  'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=250'
];

async function main() {
  console.log('===========================================================');
  console.log('🌱 Starting SkillSwap PostgreSQL Normalized Database Seeding');
  console.log('===========================================================');

  // 1. Clean existing records in reverse dependency order
  console.log('🧹 Purging existing database tables...');
  await prisma.userBlock.deleteMany();
  await prisma.userReport.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.review.deleteMany();
  await prisma.session.deleteMany();
  await prisma.swapRequest.deleteMany();
  await prisma.learningRequest.deleteMany();
  await prisma.studentAvailability.deleteMany();
  await prisma.studentSkill.deleteMany();
  await prisma.studentProfile.deleteMany();
  await prisma.skill.deleteMany();
  await prisma.college.deleteMany();
  await prisma.user.deleteMany();
  console.log('✅ All tables purged.');

  // Pre-compute bcrypt password hashes
  const studentPasswordHash = await bcrypt.hash('password123', 10);
  const adminPasswordHash = await bcrypt.hash('AdminSecurePass2026!', 10);

  // -------------------------------------------------------------------------
  // 2. SEED COLLEGES (10 Tamil Nadu institutions)
  // -------------------------------------------------------------------------
  console.log('🏛️  Seeding 10 Tamil Nadu Colleges...');
  const collegeMap: Record<string, string> = {};
  for (const c of COLLEGES_DATA) {
    const college = await prisma.college.create({
      data: {
        name: c.name,
        city: c.city,
        emailDomain: c.emailDomain,
        isApproved: true
      }
    });
    collegeMap[c.name] = college.id;
  }
  const collegeKeys = Object.keys(collegeMap);
  console.log(`✅ Seeded ${collegeKeys.length} colleges.`);

  // -------------------------------------------------------------------------
  // 3. SEED REUSABLE SKILLS (29 curated skills)
  // -------------------------------------------------------------------------
  console.log('📚 Seeding 29 Reusable Skills...');
  const skillMap: Record<string, string> = {};
  for (const s of SKILLS_DATA) {
    const skill = await prisma.skill.create({
      data: {
        name: s.name,
        category: s.category,
        description: s.description,
        isActive: true
      }
    });
    skillMap[s.name] = skill.id;
  }
  const skillNames = Object.keys(skillMap);
  console.log(`✅ Seeded ${skillNames.length} skills.`);

  // -------------------------------------------------------------------------
  // 4. SEED ADMINISTRATOR ACCOUNT
  // -------------------------------------------------------------------------
  console.log('👑 Seeding Administrator User...');
  const adminUser = await prisma.user.create({
    data: {
      name: 'SkillSwap Platform Admin',
      email: 'admin@skillswap.edu',
      passwordHash: adminPasswordHash,
      role: Role.ADMIN,
      emailVerified: true
    }
  });
  console.log(`✅ Admin created with ID: ${adminUser.id}`);

  // -------------------------------------------------------------------------
  // 5. SEED DEMO STUDENT: Arun K. (CEG Anna University)
  // -------------------------------------------------------------------------
  console.log('🎓 Seeding Primary Demo Student (Arun K.)...');
  const cegCollegeId = collegeMap['College of Engineering, Guindy (CEG), Anna University'];

  const demoUser = await prisma.user.create({
    data: {
      name: 'Arun K.',
      email: 'arun.k@ceg.annauniv.edu',
      passwordHash: studentPasswordHash,
      role: Role.STUDENT,
      emailVerified: true
    }
  });

  const demoProfile = await prisma.studentProfile.create({
    data: {
      userId: demoUser.id,
      collegeId: cegCollegeId,
      department: 'Computer Science and Engineering',
      yearOfStudy: '3rd Year',
      city: 'Chennai',
      bio: 'Pre-final year CSE student at CEG passionate about full-stack web development and Python scripting. Looking to learn product design principles and creative video editing.',
      avatarUrl: AVATARS[0],
      preferredLocation: 'CEG Campus Library / Guindy',
      isVerified: true
    }
  });

  // Arun's Skills (Teaches Python & Web Dev; Learns UI/UX Design & Video Editing)
  await prisma.studentSkill.createMany({
    data: [
      {
        studentId: demoProfile.userId,
        skillId: skillMap['Python'],
        skillType: SkillType.TEACH,
        proficiencyLevel: ProficiencyLevel.ADVANCED,
        teachingMode: TeachingMode.BOTH,
        availability: 'Weekends & weekday evenings'
      },
      {
        studentId: demoProfile.userId,
        skillId: skillMap['Web Development'],
        skillType: SkillType.TEACH,
        proficiencyLevel: ProficiencyLevel.INTERMEDIATE,
        teachingMode: TeachingMode.ONLINE,
        availability: 'Saturdays 2:00 PM - 5:00 PM'
      },
      {
        studentId: demoProfile.userId,
        skillId: skillMap['UI/UX Design'],
        skillType: SkillType.LEARN,
        proficiencyLevel: ProficiencyLevel.BEGINNER,
        teachingMode: TeachingMode.ONLINE
      },
      {
        studentId: demoProfile.userId,
        skillId: skillMap['Video Editing'],
        skillType: SkillType.LEARN,
        proficiencyLevel: ProficiencyLevel.BEGINNER,
        teachingMode: TeachingMode.BOTH
      }
    ]
  });

  // Arun's Weekly Recurring Availability
  await prisma.studentAvailability.createMany({
    data: [
      {
        studentId: demoProfile.userId,
        dayOfWeek: DayOfWeek.SATURDAY,
        startTime: '10:00',
        endTime: '12:00',
        timeZone: 'Asia/Kolkata'
      },
      {
        studentId: demoProfile.userId,
        dayOfWeek: DayOfWeek.SUNDAY,
        startTime: '16:00',
        endTime: '18:00',
        timeZone: 'Asia/Kolkata'
      }
    ]
  });

  // -------------------------------------------------------------------------
  // 6. SEED 55+ NORMALIZED STUDENT PROFILES ACROSS TAMIL NADU
  // -------------------------------------------------------------------------
  console.log('👥 Seeding 55 Student Accounts across Tamil Nadu...');
  const studentUserIds: string[] = [demoUser.id];

  // Specific peer anchors designed for deterministic reciprocal matching with Arun:
  // 1) Priya S. (SSN Chennai): Teaches UI/UX Design & Figma | Wants Python & Data Analysis (RECIPROCAL SWAP WITH ARUN)
  // 2) Sneha R. (CIT Coimbatore): Teaches Video Editing & Premiere Pro | Wants Web Development & React.js (RECIPROCAL SWAP WITH ARUN)
  // 3) Karthik V. (NIT Trichy): Teaches Machine Learning & Deep Learning | Wants Python (DIRECT LEARNING REQUEST)
  // 4) Divya M. (PSG Tech): Teaches Flutter & Java | Wants UI/UX Design & Python
  // 5) Naveen P. (TCE Madurai): Teaches DSA & Algorithms | Wants Flutter & Java (RECIPROCAL SWAP WITH DIVYA)

  for (let i = 0; i < 55; i++) {
    const firstName = FIRST_NAMES[i % FIRST_NAMES.length];
    const initial = LAST_INITIALS[i % LAST_INITIALS.length];
    const collegeName = collegeKeys[i % collegeKeys.length];
    const collegeId = collegeMap[collegeName];
    const collegeObj = COLLEGES_DATA.find(c => c.name === collegeName)!;
    const department = DEPARTMENTS[i % DEPARTMENTS.length];
    const yearNumber = (i % 4) + 1;
    const yearStr = `${yearNumber}${['st', 'nd', 'rd', 'th'][yearNumber - 1]} Year`;
    const avatar = AVATARS[i % AVATARS.length];
    const email = `${firstName.toLowerCase()}.${initial.toLowerCase().replace('.', '')}${i + 1}@${collegeObj.emailDomain}`;

    const user = await prisma.user.create({
      data: {
        name: `${firstName} ${initial}`,
        email,
        passwordHash: studentPasswordHash,
        role: Role.STUDENT,
        emailVerified: true
      }
    });

    const profile = await prisma.studentProfile.create({
      data: {
        userId: user.id,
        collegeId,
        department,
        yearOfStudy: yearStr,
        city: collegeObj.city,
        bio: `${yearStr} ${department} student at ${collegeName.split(',')[0]}. Enthusiastic about peer mentorship and reciprocal skill swaps.`,
        avatarUrl: avatar,
        preferredLocation: `${collegeObj.city} Campus / Online`,
        isVerified: i % 5 !== 0 // 80% verified
      }
    });

    studentUserIds.push(user.id);

    // Assign skills
    let teachSkill1 = skillNames[(i * 3) % skillNames.length];
    let teachSkill2 = skillNames[(i * 3 + 1) % skillNames.length];
    let learnSkill1 = skillNames[(i * 3 + 2) % skillNames.length];
    let learnSkill2 = skillNames[(i * 3 + 3) % skillNames.length];

    // Guarantee exact reciprocal pairs for key demo accounts
    if (i === 0) {
      // Priya S.
      teachSkill1 = 'UI/UX Design';
      teachSkill2 = 'Figma';
      learnSkill1 = 'Python';
      learnSkill2 = 'Data Analysis';
    } else if (i === 1) {
      // Sneha R.
      teachSkill1 = 'Video Editing';
      teachSkill2 = 'Premiere Pro';
      learnSkill1 = 'Web Development';
      learnSkill2 = 'React.js';
    } else if (i === 2) {
      // Karthik V.
      teachSkill1 = 'Machine Learning';
      teachSkill2 = 'Deep Learning';
      learnSkill1 = 'Python';
      learnSkill2 = 'SQL & Databases';
    } else if (i === 3) {
      // Divya M.
      teachSkill1 = 'Flutter';
      teachSkill2 = 'Java';
      learnSkill1 = 'UI/UX Design';
      learnSkill2 = 'Python';
    } else if (i === 4) {
      // Naveen P.
      teachSkill1 = 'DSA & Algorithms';
      teachSkill2 = 'C++';
      learnSkill1 = 'Flutter';
      learnSkill2 = 'Java';
    }

    await prisma.studentSkill.createMany({
      data: [
        {
          studentId: profile.userId,
          skillId: skillMap[teachSkill1],
          skillType: SkillType.TEACH,
          proficiencyLevel: ProficiencyLevel.ADVANCED,
          teachingMode: i % 2 === 0 ? TeachingMode.ONLINE : TeachingMode.BOTH,
          availability: 'Flexible weekends'
        },
        {
          studentId: profile.userId,
          skillId: skillMap[teachSkill2],
          skillType: SkillType.TEACH,
          proficiencyLevel: ProficiencyLevel.INTERMEDIATE,
          teachingMode: TeachingMode.ONLINE
        },
        {
          studentId: profile.userId,
          skillId: skillMap[learnSkill1],
          skillType: SkillType.LEARN,
          proficiencyLevel: ProficiencyLevel.BEGINNER,
          teachingMode: TeachingMode.ONLINE
        },
        {
          studentId: profile.userId,
          skillId: skillMap[learnSkill2],
          skillType: SkillType.LEARN,
          proficiencyLevel: ProficiencyLevel.BEGINNER,
          teachingMode: TeachingMode.BOTH
        }
      ]
    });

    // Assign recurring availability slots
    await prisma.studentAvailability.createMany({
      data: [
        {
          studentId: profile.userId,
          dayOfWeek: i % 2 === 0 ? DayOfWeek.SATURDAY : DayOfWeek.SUNDAY,
          startTime: i % 2 === 0 ? '14:00' : '10:00',
          endTime: i % 2 === 0 ? '16:00' : '12:00',
          timeZone: 'Asia/Kolkata'
        }
      ]
    });
  }
  console.log(`✅ Seeded ${studentUserIds.length} student users with profiles, skills, and availabilities.`);

  // -------------------------------------------------------------------------
  // 7. SEED RECIPROCAL SKILL-SWAP REQUESTS
  // -------------------------------------------------------------------------
  console.log('🔄 Seeding Skill-Swap Requests...');
  const priyaUserId = studentUserIds[1];
  const snehaUserId = studentUserIds[2];
  const karthikUserId = studentUserIds[3];
  const divyaUserId = studentUserIds[4];
  const naveenUserId = studentUserIds[5];

  // Swap Request 1: Priya -> Arun (Priya teaches UI/UX Design; Arun teaches Python)
  const swapReq1 = await prisma.swapRequest.create({
    data: {
      requesterId: priyaUserId,
      recipientId: demoUser.id,
      requesterTeachesSkillId: skillMap['UI/UX Design'],
      requesterLearnsSkillId: skillMap['Python'],
      recipientTeachesSkillId: skillMap['Python'],
      recipientLearnsSkillId: skillMap['UI/UX Design'],
      message: 'Hi Arun! Saw that you teach Python and want to learn UI/UX design. I would love to do a 1-on-1 reciprocal swap: Figma wireframing for your Python scripting lessons!',
      preferredMode: TeachingMode.ONLINE,
      status: RequestStatus.ACCEPTED
    }
  });

  // Swap Request 2: Sneha -> Arun (Sneha teaches Video Editing; Arun teaches Web Development)
  const swapReq2 = await prisma.swapRequest.create({
    data: {
      requesterId: snehaUserId,
      recipientId: demoUser.id,
      requesterTeachesSkillId: skillMap['Video Editing'],
      requesterLearnsSkillId: skillMap['Web Development'],
      recipientTeachesSkillId: skillMap['Web Development'],
      recipientLearnsSkillId: skillMap['Video Editing'],
      message: 'Hello Arun! I can guide you through Premiere Pro color grading and pacing in exchange for responsive Web Development mentorship.',
      preferredMode: TeachingMode.ONLINE,
      status: RequestStatus.SCHEDULED
    }
  });

  // Swap Request 3: Naveen -> Divya (Naveen teaches DSA; Divya teaches Flutter)
  await prisma.swapRequest.create({
    data: {
      requesterId: naveenUserId,
      recipientId: divyaUserId,
      requesterTeachesSkillId: skillMap['DSA & Algorithms'],
      requesterLearnsSkillId: skillMap['Flutter'],
      recipientTeachesSkillId: skillMap['Flutter'],
      recipientLearnsSkillId: skillMap['DSA & Algorithms'],
      message: 'Hey Divya! Preparing for product internships and need Flutter app help. Can mentor you on dynamic programming and graph algorithms.',
      preferredMode: TeachingMode.BOTH,
      status: RequestStatus.PENDING
    }
  });

  // -------------------------------------------------------------------------
  // 8. SEED DIRECT LEARNING REQUESTS
  // -------------------------------------------------------------------------
  console.log('📩 Seeding Direct Learning Requests in various statuses...');

  // Learning Request: Karthik -> Arun (Pending)
  await prisma.learningRequest.create({
    data: {
      requesterId: karthikUserId,
      teacherId: demoUser.id,
      skillId: skillMap['Python'],
      message: 'Hi Arun, looking for guidance on Python asynchronous libraries and API design for an open-source project.',
      preferredMode: TeachingMode.ONLINE,
      preferredStartAt: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // In 3 days
      status: RequestStatus.PENDING
    }
  });

  // Learning Request: Arun -> Sneha (Accepted)
  const learningReq2 = await prisma.learningRequest.create({
    data: {
      requesterId: demoUser.id,
      teacherId: snehaUserId,
      skillId: skillMap['Video Editing'],
      message: 'Hi Sneha! Loved your video editing portfolio. Looking to learn basic cut pacing and audio sync.',
      preferredMode: TeachingMode.ONLINE,
      preferredStartAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
      status: RequestStatus.COMPLETED
    }
  });

  // -------------------------------------------------------------------------
  // 9. SEED SESSIONS (Upcoming Scheduled & Past Completed)
  // -------------------------------------------------------------------------
  console.log('📅 Seeding Mentorship & Swap Sessions...');

  // Upcoming Scheduled Session: Arun (teaching Web Dev) to Sneha
  const upcomingSession = await prisma.session.create({
    data: {
      swapRequestId: swapReq2.id,
      teacherId: demoUser.id,
      learnerId: snehaUserId,
      skillId: skillMap['Web Development'],
      scheduledStartAt: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000), // Next weekend
      durationMinutes: 60,
      mode: TeachingMode.ONLINE,
      meetingUrl: 'https://meet.google.com/skp-dev-live',
      status: SessionStatus.SCHEDULED
    }
  });

  // Completed Past Session: Priya (teaching UI/UX) to Arun
  const completedSession = await prisma.session.create({
    data: {
      swapRequestId: swapReq1.id,
      teacherId: priyaUserId,
      learnerId: demoUser.id,
      skillId: skillMap['UI/UX Design'],
      scheduledStartAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000), // 5 days ago
      durationMinutes: 90,
      mode: TeachingMode.ONLINE,
      meetingUrl: 'https://meet.google.com/skp-ux-done',
      status: SessionStatus.COMPLETED
    }
  });

  // -------------------------------------------------------------------------
  // 10. SEED REVIEWS & RATINGS
  // -------------------------------------------------------------------------
  console.log('⭐ Seeding Session Ratings and Reviews...');

  // Arun reviews Priya for completed UI/UX session
  await prisma.review.create({
    data: {
      sessionId: completedSession.id,
      reviewerId: demoUser.id,
      revieweeId: priyaUserId,
      rating: 5,
      comment: 'Priya is an incredible mentor! She walked through design token hierarchies and responsive auto-layout in Figma with great clarity. Highly recommend!'
    }
  });

  // Priya reviews Arun as an engaged learner
  await prisma.review.create({
    data: {
      sessionId: completedSession.id,
      reviewerId: priyaUserId,
      revieweeId: demoUser.id,
      rating: 5,
      comment: 'Arun is a proactive and engaged peer. He quickly grasped user journey mapping and had thoughtful questions throughout.'
    }
  });

  // -------------------------------------------------------------------------
  // 11. SEED NOTIFICATIONS
  // -------------------------------------------------------------------------
  console.log('🔔 Seeding In-App Notifications...');
  await prisma.notification.createMany({
    data: [
      {
        userId: demoUser.id,
        type: 'SWAP_REQUEST_RECEIVED',
        title: 'New Reciprocal Swap Request',
        message: 'Priya S. accepted your reciprocal skill swap proposal (Python ⇄ UI/UX Design).',
        relatedEntityType: 'swap_requests',
        relatedEntityId: swapReq1.id,
        isRead: true
      },
      {
        userId: demoUser.id,
        type: 'SESSION_UPCOMING',
        title: 'Upcoming Session Reminder',
        message: 'Your Web Development session with Sneha R. is scheduled in 4 days at Google Meet.',
        relatedEntityType: 'sessions',
        relatedEntityId: upcomingSession.id,
        isRead: false
      },
      {
        userId: demoUser.id,
        type: 'REVIEW_RECEIVED',
        title: 'You received a 5-star review! ⭐',
        message: 'Priya S. left you positive feedback for your recent collaborative session.',
        relatedEntityType: 'reviews',
        relatedEntityId: completedSession.id,
        isRead: false
      }
    ]
  });

  // -------------------------------------------------------------------------
  // 12. SEED SAMPLE SAFETY REPORTS & USER BLOCKS
  // -------------------------------------------------------------------------
  console.log('🛡️  Seeding Safety Moderation Records (Reports & Blocks)...');
  const studentAId = studentUserIds[10];
  const studentBId = studentUserIds[11];

  await prisma.userReport.create({
    data: {
      reporterId: studentAId,
      reportedId: studentBId,
      reason: 'Inappropriate communication',
      details: 'Sent unsolicited spam messages during off-platform contact inquiry.',
      status: ReportStatus.RESOLVED
    }
  });

  await prisma.userBlock.create({
    data: {
      blockerId: studentAId,
      blockedId: studentBId
    }
  });

  console.log('===========================================================');
  console.log('🎉 SkillSwap Normalized Database Seeding Completed!');
  console.log('===========================================================');
  console.log(`🏛️  Colleges:         ${collegeKeys.length} Tamil Nadu Engineering Colleges`);
  console.log(`📚 Skills:           ${skillNames.length} Verified Reusable Skills`);
  console.log(`👥 Students:         ${studentUserIds.length} Total Registered Student Profiles`);
  console.log(`🔑 Demo Student:     arun.k@ceg.annauniv.edu / password123`);
  console.log(`👑 Platform Admin:   admin@skillswap.edu / AdminSecurePass2026!`);
  console.log('===========================================================');
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed with error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
