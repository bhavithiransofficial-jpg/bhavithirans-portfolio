// Questions and answers from my College FAQ Chatbot project.
// STOP_WORDS is scikit-learn's English list, so matching works the same way as the Python app.
const FAQ_DATA = [
  {
    "question": "What is the placement process?",
    "answer": "The placement process generally includes company registration, eligibility verification, pre-placement briefing, aptitude or technical tests, interview rounds, and final selection. The exact process may vary by company."
  },
  {
    "question": "Who is eligible for placements?",
    "answer": "Students who satisfy the eligibility criteria specified by the recruiting company can participate. Eligibility may depend on academic percentage, CGPA, backlogs, graduation year, skills, and other company requirements."
  },
  {
    "question": "How can I register for placements?",
    "answer": "Students can register through the college placement cell or the placement portal. Keep your resume, academic details, contact information, and other required documents ready."
  },
  {
    "question": "What documents are required for placement?",
    "answer": "Commonly required documents include a resume, college ID card, academic mark sheets, certificates, government ID, passport-size photographs, and internship or project certificates when requested."
  },
  {
    "question": "What is an aptitude test?",
    "answer": "An aptitude test evaluates skills such as quantitative aptitude, logical reasoning, verbal ability, data interpretation, and problem-solving."
  },
  {
    "question": "How should I prepare for aptitude tests?",
    "answer": "Practice quantitative aptitude, logical reasoning, verbal ability, data interpretation, and time-management questions regularly. Taking mock tests can also improve speed and accuracy."
  },
  {
    "question": "What happens after the aptitude test?",
    "answer": "Depending on the company, shortlisted students may attend technical interviews, coding tests, group discussions, HR interviews, or other assessment rounds."
  },
  {
    "question": "What is a technical interview?",
    "answer": "A technical interview evaluates your knowledge of programming, databases, data structures, operating systems, computer networks, projects, and technologies relevant to the job."
  },
  {
    "question": "What is an HR interview?",
    "answer": "An HR interview generally focuses on communication, career goals, teamwork, strengths, weaknesses, motivation, adaptability, and your interest in the organization."
  },
  {
    "question": "How can I prepare for a technical interview?",
    "answer": "Revise programming fundamentals, data structures, databases, SQL, object-oriented programming, computer fundamentals, and the technologies mentioned in your resume. Be prepared to explain your academic projects."
  },
  {
    "question": "How should I prepare my resume?",
    "answer": "Keep your resume concise and organized. Include education, technical skills, projects, internships, certifications, achievements, and relevant experience. Avoid incorrect information and unnecessary details."
  },
  {
    "question": "Can internships help with placements?",
    "answer": "Yes. Internships can provide practical experience, industry exposure, technical skills, and project experience. They can also give you examples to discuss during interviews."
  },
  {
    "question": "What skills are useful for software jobs?",
    "answer": "Useful skills include programming, problem-solving, data structures, databases, SQL, Git, software development fundamentals, communication, teamwork, and knowledge of technologies relevant to the target role."
  },
  {
    "question": "Can students with backlogs attend placements?",
    "answer": "This depends on the recruiting company's eligibility criteria. Some companies allow students with backlogs while others may require students to have no active backlogs."
  },
  {
    "question": "How can I improve my communication skills?",
    "answer": "Practice speaking regularly, participate in group discussions, read technical and general topics, explain your projects clearly, and practice common interview questions."
  },
  {
    "question": "What should I wear for an interview?",
    "answer": "Professional formal clothing is generally appropriate for interviews. Maintain a neat appearance and carry the documents requested by the recruiter."
  },
  {
    "question": "What should I do before an interview?",
    "answer": "Research the company, review the job description, revise your technical fundamentals, prepare your project explanation, practice common HR questions, and keep your documents ready."
  },
  {
    "question": "What is campus recruitment?",
    "answer": "Campus recruitment is a process where companies recruit students directly through educational institutions. The college placement cell generally coordinates the recruitment activities."
  },
  {
    "question": "What is the role of the placement cell?",
    "answer": "The placement cell generally coordinates company visits, placement registrations, recruitment schedules, training activities, communication with recruiters, and student placement-related activities."
  },
  {
    "question": "How can I find placement opportunities?",
    "answer": "Check official placement-cell announcements, college placement portals, company career pages, internship and job platforms, and verified recruitment announcements."
  },
  {
    "question": "What should I do if I am not selected?",
    "answer": "Use the experience to identify areas for improvement. Continue developing technical and communication skills, practice aptitude and interviews, improve your resume, and participate in future opportunities."
  },
  {
    "question": "What programming languages should I learn?",
    "answer": "Choose at least one programming language and become comfortable with its fundamentals. Python, Java, JavaScript, and C++ are commonly used in software-related roles, but requirements vary by company."
  },
  {
    "question": "How important are projects for placements?",
    "answer": "Projects can demonstrate your practical knowledge and problem-solving ability. Be prepared to explain the project's objective, technologies, your contribution, challenges, and results."
  },
  {
    "question": "What is a group discussion?",
    "answer": "A group discussion is an assessment where candidates discuss a topic with other participants. Recruiters may observe communication, reasoning, teamwork, listening, and the ability to present ideas clearly."
  },
  {
    "question": "How can I contact the placement cell?",
    "answer": "Replace this message with your college's official placement-cell contact details, office location, email address, and phone number."
  }
];

const STOP_WORDS = new Set("a about above across after afterwards again against all almost alone along already also although always am among amongst amoungst amount an and another any anyhow anyone anything anyway anywhere are around as at back be became because become becomes becoming been before beforehand behind being below beside besides between beyond bill both bottom but by call can cannot cant co con could couldnt cry de describe detail do done down due during each eg eight either eleven else elsewhere empty enough etc even ever every everyone everything everywhere except few fifteen fifty fill find fire first five for former formerly forty found four from front full further get give go had has hasnt have he hence her here hereafter hereby herein hereupon hers herself him himself his how however hundred i ie if in inc indeed interest into is it its itself keep last latter latterly least less ltd made many may me meanwhile might mill mine more moreover most mostly move much must my myself name namely neither never nevertheless next nine no nobody none noone nor not nothing now nowhere of off often on once one only onto or other others otherwise our ours ourselves out over own part per perhaps please put rather re same see seem seemed seeming seems serious several she should show side since sincere six sixty so some somehow someone something sometime sometimes somewhere still such system take ten than that the their them themselves then thence there thereafter thereby therefore therein thereupon these they thick thin third this those though three through throughout thru thus to together too top toward towards twelve twenty two un under until up upon us very via was we well were what whatever when whence whenever where whereafter whereas whereby wherein whereupon wherever whether which while whither who whoever whole whom whose why will with within without would yet you your yours yourself yourselves".split(" "));
