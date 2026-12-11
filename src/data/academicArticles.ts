export interface AcademicArticle {
  id: string;
  orderNumber: number;
  topic: string;
  doiLink: string;
  doiDisplay: string;
  journal: string;
  publicationYear: string;
  conceptualDefinition: string;
  abstract: string;
  authors: {
    name: string;
    isCorresponding?: boolean;
    role?: string;
  }[];
  citation: {
    apaFull: string;
    parenthetical?: string;
    narrative?: string;
  };
  // Analytical dimensions derived directly from the verified text
  keyCauses: string[];
  keyConsequences: string[];
  methodology: string;
  sampleSize: string;
  location: string;
  institutionalRecommendation: string;
}

export const ACADEMIC_ARTICLES: AcademicArticle[] = [
  {
    id: "article-1",
    orderNumber: 1,
    topic: "Academic Stress among University Students in Pakistan: Causes and Consequences",
    doiLink: "https://doi.org/10.36902/rjsser-vol2-iss2-2022(27-34)",
    doiDisplay: "https://doi.org/10.36902/rjsser-vol2-iss2-2022(27-34)",
    journal: "Research Journal of Social Sciences & Economics Review, Volume 3, Issue 2, Pages 27–34",
    publicationYear: "2022 (April–June)",
    conceptualDefinition:
      "Academic stress refers to the psychological and emotional pressure experienced by students when they face academic demands and expectations that they find difficult to manage. It occurs when students perceive that the academic requirements placed upon them are greater than their abilities, resources, or preparation. Academic stress may arise from various factors, including examination pressure, heavy workloads, assignments, tight deadlines, fear of failure, lack of preparation, parental expectations, and competition for good grades. University students may experience academic stress when they struggle to balance their educational responsibilities with their personal and social lives. This stress can negatively affect their mental well-being, concentration, motivation, sleep quality, and academic performance. In particular, examination fear, unpreparedness, and parental pressure are important sources of academic stress among university students in Pakistan. Therefore, academic stress is an important psychological concern that influences students' educational experiences, emotional well-being, and overall academic achievement.",
    abstract:
      "his  descriptive  study  aimed  to  explore  the  causes  and  consequences  of  academic  stress  among university  students.  A  stratified  random  sampling  technique  was  used  to  draw  660  studentsas  a sample of the studyout of 1018populationfrom Hazara Division, Khyber Pakhtunkhwa, Pakistan. A self-developed survey  questionnaire  was  used  as  a  data  collection  tool  from  both  male  and  female students of three selected universities inHazara division. The first part of the questionnaire explored the  causes  of  stress  while the secondexamined  the  consequences  of  stress.  The  data  obtained  were analyzed using descriptive statistics, t-testand analysis of variance (ANOVA). The results indicated a considerable  proportion  of  the  university  students  who  faced  academic  stressdue  to a variety  of reasons including fear of examination, unpreparedness and parental pressure; however, there was no significant  difference  found  in the stress  level  of  gender.  The  study  also  suggested developinga guidance  and  counseling  cell/platform in  universitiesfor  inculcating  stress  management  strategies among students for better performance.Keywords:Academic Stress; Causes of Stress; Consequences of Stress; University Students.",
    authors: [
      { name: "Sundas Shakeel" },
      { name: "Dr. Shawana Faza" },
      { name: "Dr. Muhammad Iqbal Majoka", isCorresponding: true, role: "Corresponding Author" },
    ],
    citation: {
      apaFull: "Shakeel, S., Faza, S., & Majoka, M. I. (2022). Academic stress among university students in Pakistan: Causes and consequences. Research Journal of Social Sciences & Economics Review, 3(2), 27–34. https://doi.org/10.36902/rjsser-vol2-iss2-2022(27-34)",
      parenthetical: "(Shakeel et al., 2022)",
      narrative: "Shakeel et al. (2022)",
    },
    keyCauses: [
      "Fear of examination",
      "Unpreparedness",
      "Parental pressure & expectations",
      "Heavy workloads & assignments",
      "Tight deadlines & grade competition",
    ],
    keyConsequences: [
      "Negative effect on mental well-being",
      "Decreased concentration & motivation",
      "Poor sleep quality",
      "Diminished academic performance",
    ],
    methodology: "Descriptive survey questionnaire, stratified random sampling, t-test & ANOVA",
    sampleSize: "660 students (out of 1018 population)",
    location: "Hazara Division, Khyber Pakhtunkhwa, Pakistan (3 Universities)",
    institutionalRecommendation:
      "Developing a guidance and counseling cell/platform in universities for inculcating stress management strategies among students for better performance.",
  },
  {
    id: "article-2",
    orderNumber: 2,
    topic: "Examining the Effects of Academic Stress on Student Well-Being in Higher Education",
    doiLink: "https://doi.org/10.1057/s41599-025-04698-y",
    doiDisplay: "https://doi.org/10.1057/s41599-025-04698-y",
    journal: "Humanities and Social Sciences Communications, Volume 12, Article 449",
    publicationYear: "2025",
    conceptualDefinition:
      "Academic stress originates when students face academic demands that they perceive as excessive compared to their resources or capabilities, leading to a cycle of negative thoughts and diminished academic performance (García-Ros et al., 2012, as cited in the article). It may arise from task and assignment overload, assessment pressure, limited time, teacher-related factors, self-demand, and difficulty reconciling academic, family and work responsibilities. It can affect students physically (fatigue, sleep disturbances, headaches), psychologically (anxiety, concentration problems, depression) and behaviorally (lack of motivation, changes in eating habits, isolation), with repercussions on academic performance and overall well-being.",
    abstract:
      "This study examines the impact of academic stress, exacerbated by the COVID-19 pandemic, on the mental health of university students. Using a mixed methodology, quantitative data obtained through a validated questionnaire and qualitative data collected in focus groups were combined, providing a comprehensive picture of stress's physical, psychological, and behavioral manifestations in 256 students at the Faculty of Education of the University of La Laguna. Quantitative results show that the main stressors are homework overload, assessment pressure, and difficulty reconciling academic and personal life. The qualitative analysis delves into how students perceive and manage these factors, revealing strategies such as planning and emotional support to mitigate stress. The combined findings suggest institutional interventions to reduce academic stress and promote an environment conducive to students' holistic wellbeing.",
    authors: [
      { name: "David Pérez-Jorge" },
      { name: "Majda Boutaba-Alehyan" },
      { name: "Ana Isabel González-Contreras" },
      { name: "Itahisa Pérez-Pérez", isCorresponding: true, role: "Corresponding Author" },
    ],
    citation: {
      apaFull: "Pérez-Jorge, D., Boutaba-Alehyan, M., González-Contreras, A. I., & Pérez-Pérez, I. (2025). Examining the effects of academic stress on student well-being in higher education. Humanities and Social Sciences Communications, 12, Article 449.",
      parenthetical: "(Pérez-Jorge et al., 2025)",
      narrative: "Pérez-Jorge et al. (2025)",
    },
    keyCauses: [
      "Homework & task overload",
      "Assessment pressure",
      "Limited time & self-demand",
      "Teacher-related factors",
      "Reconciling academic, family & work responsibilities (exacerbated by COVID-19)",
    ],
    keyConsequences: [
      "Physical: Fatigue, sleep disturbances, headaches",
      "Psychological: Anxiety, concentration issues, depression",
      "Behavioral: Motivation deficit, dietary changes, social isolation",
    ],
    methodology: "Mixed methodology (Quantitative validated questionnaire + Qualitative focus groups)",
    sampleSize: "256 students",
    location: "Faculty of Education, University of La Laguna (Spain)",
    institutionalRecommendation:
      "Institutional interventions to reduce academic workload, promote time planning, and provide emotional support platforms for holistic well-being.",
  },
  {
    id: "article-3",
    orderNumber: 3,
    topic: "Family and Academic Stress and Their Impact on Students' Depression Level and Academic Performance",
    doiLink: "https://doi.org/10.3389/fpsyt.2022.8693371",
    doiDisplay: "https://doi.org/10.3389/fpsyt.2022.8693371",
    journal: "Frontiers in Psychiatry, Volume 13, Article 869337",
    publicationYear: "2022",
    conceptualDefinition:
      "Academic stress is defined as a condition of physical or psychological arousal in reaction to academic-related pressures and educational demands—such as ongoing study, writing papers, exams and test preparation, grade-level competitiveness, unrealistic assignment deadlines, and gaining a large quantity of knowledge in a short period—that exceed an individual's coping resources (Lazarus & Folkman, 1984; Yang et al., 2021; Popa-Velea et al., 2021, as cited in the article). When college students face excessive academic stress, it triggers negative physical and psychological consequences (such as fatigue, headaches, loss of appetite, gastrointestinal issues, anxiety, and depression), ultimately diminishing their learning outcomes and academic performance.",
    abstract:
      "Current research examines the impact of academic and familial stress on students' depression levels and the subsequent impact on their academic performance based on Lazarus' cognitive appraisal theory of stress. The non-probability convenience sampling technique has been used to collect data from undergraduate and postgraduate students using a modified questionnaire with a five-point Likert scale. This study used the SEM method to examine the link between stress, depression, and academic performance. It was confirmed that academic and family stress leads to depression among students, negatively affecting their academic performance and learning outcomes. This research provides valuable information to parents, educators, and other stakeholders concerned about their childrens' education and performance.",
    authors: [
      { name: "Yuwei Deng" },
      { name: "Jacob Cherian" },
      { name: "Noor Un Nisa Khan" },
      { name: "Kalpina Kumari" },
      { name: "Muhammad Safdar Sial", isCorresponding: true, role: "Corresponding Author" },
      { name: "Ubaldo Comite" },
      { name: "Beata Gavurova" },
      { name: "József Popp" },
    ],
    citation: {
      apaFull: "Deng, Y., Cherian, J., Khan, N. U. N., Kumari, K., Sial, M. S., Comite, U., Gavurova, B., & Popp, J. (2022). Family and academic stress and their impact on students' depression level and academic performance. Frontiers in Psychiatry, 13, Article 869337.",
      parenthetical: "(Deng et al., 2022)",
      narrative: "Deng et al. (2022)",
    },
    keyCauses: [
      "Combined academic & familial stress",
      "Unrealistic assignment deadlines",
      "Grade-level competitiveness",
      "Gaining vast knowledge in short timeframes",
      "Ongoing examination and paper writing pressure",
    ],
    keyConsequences: [
      "Elevated depression levels",
      "Fatigue, headaches & loss of appetite",
      "Gastrointestinal disorders & chronic anxiety",
      "Degraded learning outcomes & academic grades",
    ],
    methodology: "Structural Equation Modeling (SEM), Non-probability convenience sampling, 5-point Likert scale questionnaire",
    sampleSize: "Undergraduate and postgraduate university students",
    location: "Multidisciplinary academic cohort (Cross-regional study)",
    institutionalRecommendation:
      "Active collaboration between parents and academic educators to mitigate familial expectations and provide targeted psychological counseling.",
  },
  {
    id: "article-4",
    orderNumber: 4,
    topic: "Academic Stress and its Sources Among University Students",
    doiLink: "http://dx.doi.org/10.13005/bpj/1404",
    doiDisplay: "http://dx.doi.org/10.13005/bpj/1404",
    journal: "Biomedical and Pharmacology Journal, Volume 11, Issue 1, Pages 531–537",
    publicationYear: "2018",
    conceptualDefinition:
      "Academic stress is explained as an interaction between environmental stressors, a student's cognitive appraisal, and their reactions to those demands (Lee & Larson, 2000, as cited in the article). In an academic setting, it stems from internal and external expectations—such as parental pressure, fear of failure, personal inadequacy, peer competition, excessive assignments, a vast syllabus, poor time management, interpersonal difficulties with teachers, and inadequate study facilities. When these academic demands exceed a student's coping resources, it triggers physiological 'fight or flight' responses (such as increased heart rate and blood pressure) and severe psychological or behavioral issues—including anxiety, depression, irritability, inability to concentrate, poor eating and sleeping patterns, and diminished overall well-being.",
    abstract:
      "Stress has become part of students' academic life due to the various internal and external expectations placed upon their shoulders. Adolescents are particularly vulnerable to the problems associated with academic stress as transitions occur at an individual and social level. It therefore, becomes imperative to understand the sources and impact of academic stress in order to derive adequate and efficient intervention strategies. The study employed a quantitative research design where participants were screened using Academic Stress Scale (Rajendran & Kaliappan, 1991) from four streams namely, commerce, management, humanities, and basic sciences. The five dimensions of sources such as personal inadequacy, fear of failure, interpersonal difficulties with teachers, teacher pupil relationship and inadequate study facilities were further analysed and gender differences were also obtained. Understanding the sources of stress would facilitate the development of effective counselling modules and intervention strategies by school psychologists and counsellors in order to help students alleviate stress.",
    authors: [
      { name: "K. Jayasankara Reddy", isCorresponding: true, role: "Corresponding Author" },
      { name: "Karishma Rajan Menon" },
      { name: "Anjana Thattil" },
    ],
    citation: {
      apaFull: "Reddy, K. J., Menon, K. R., & Thattil, A. (2018). Academic stress and its sources among university students. Biomedical and Pharmacology Journal, 11(1), 531–537.",
      parenthetical: "(Reddy et al., 2018)",
      narrative: "Reddy et al. (2018)",
    },
    keyCauses: [
      "Personal inadequacy & fear of failure",
      "Teacher-pupil relationship & interpersonal difficulties",
      "Inadequate study facilities",
      "Vast syllabus & poor time management",
      "Internal expectations & peer competition",
    ],
    keyConsequences: [
      "Physiological 'fight or flight' (elevated heart rate & blood pressure)",
      "Anxiety, depression & severe irritability",
      "Cognitive: Inability to concentrate",
      "Disrupted eating & sleeping habits",
    ],
    methodology: "Quantitative survey using the Academic Stress Scale (Rajendran & Kaliappan, 1991), 5-factor dimension analysis",
    sampleSize: "University students across 4 academic streams (Commerce, Management, Humanities, Basic Sciences)",
    location: "Higher Education Institutions",
    institutionalRecommendation:
      "Development of effective counseling modules and intervention strategies by school psychologists to address interpersonal, facility, and curriculum stress factors.",
  },
];
