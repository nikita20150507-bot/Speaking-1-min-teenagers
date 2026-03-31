document.addEventListener("DOMContentLoaded", () => {
  const topics = [
    {
      topic: "Would you rather live in a big city or a small town?",
      support: "lifestyle, transport, social life, comfort, daily routine",
      followup: "Choose one and explain why it fits your personality."
    },
    {
      topic: "Should teenagers have part-time jobs?",
      support: "money, responsibility, stress, free time, independence",
      followup: "Give one advantage and one disadvantage."
    },
    {
      topic: "Is school more stressful now than before?",
      support: "exams, pressure, social media, expectations, competition",
      followup: "Use examples from your own school life."
    },
    {
      topic: "What makes a friendship strong?",
      support: "trust, honesty, support, communication, fun",
      followup: "Say which quality matters most."
    },
    {
      topic: "Are phones helping teenagers or distracting them?",
      support: "studying, focus, entertainment, communication, habits",
      followup: "Explain both sides before giving your opinion."
    },
    {
      topic: "Would you like to become famous online?",
      support: "money, privacy, attention, pressure, opportunities",
      followup: "Say whether online fame is worth it."
    },
    {
      topic: "What is the best way to spend a free weekend?",
      support: "rest, hobbies, friends, family, balance",
      followup: "Describe your ideal weekend."
    },
    {
      topic: "Should homework be reduced?",
      support: "learning, burnout, free time, fairness, school pressure",
      followup: "Say how much homework feels reasonable."
    },
    {
      topic: "What is one habit that improves teenage life?",
      support: "sleep, exercise, planning, reading, screen limits",
      followup: "Explain how that habit changes daily life."
    },
    {
      topic: "Do school uniforms help or limit students?",
      support: "identity, equality, comfort, rules, self-expression",
      followup: "Give your clear opinion."
    },
    {
      topic: "Is it important to be good at public speaking?",
      support: "confidence, school, future jobs, communication, leadership",
      followup: "Give a situation where public speaking matters."
    },
    {
      topic: "How can students become more confident in English?",
      support: "practice, mistakes, mindset, routine, repetition",
      followup: "Suggest a realistic plan."
    },
    {
      topic: "Should AI be used for schoolwork?",
      support: "support, cheating, creativity, speed, responsibility",
      followup: "Explain where AI helps and where it becomes a problem."
    },
    {
      topic: "Is online learning as effective as offline learning?",
      support: "flexibility, focus, discipline, interaction, convenience",
      followup: "Say which format works better for you."
    },
    {
      topic: "What subject should schools teach more seriously?",
      support: "money skills, communication, digital literacy, mental health, life skills",
      followup: "Explain why it matters in real life."
    },
    {
      topic: "Should grades define a student?",
      support: "effort, growth, talent, pressure, unfair judgment",
      followup: "Explain what grades can and cannot show."
    },
    {
      topic: "Would you rather travel with friends or family?",
      support: "comfort, fun, safety, freedom, memories",
      followup: "Explain your choice with reasons."
    },
    {
      topic: "What kind of content do teenagers consume too much?",
      support: "short videos, gaming, drama, trends, gossip",
      followup: "Explain why it becomes addictive."
    },
    {
      topic: "Can social media be used in a healthy way?",
      support: "limits, inspiration, comparison, algorithms, balance",
      followup: "Describe what healthy use looks like."
    },
    {
      topic: "What makes a teacher unforgettable?",
      support: "personality, fairness, humor, teaching style, energy",
      followup: "Say which trait matters most."
    },
    {
      topic: "Would you like to study abroad in the future?",
      support: "language, money, independence, opportunities, challenges",
      followup: "Say what excites or scares you."
    },
    {
      topic: "Should students be allowed to use headphones in class sometimes?",
      support: "concentration, rules, independence, sound, distractions",
      followup: "Suggest a fair classroom rule."
    },
    {
      topic: "What is more important: talent or discipline?",
      support: "school, sports, music, progress, long-term success",
      followup: "Use at least one example."
    },
    {
      topic: "How can a teenager protect their mental health?",
      support: "sleep, boundaries, support, routines, social media limits",
      followup: "Give practical advice, not vague advice."
    },
    {
      topic: "Should students learn how to manage money at school?",
      support: "saving, spending, budgeting, adulthood, decision-making",
      followup: "Say which money skill is most useful."
    },
    {
      topic: "What makes a person truly cool?",
      support: "confidence, kindness, authenticity, style, attitude",
      followup: "Explain the difference between looking cool and being cool."
    },
    {
      topic: "Are group projects useful or annoying?",
      support: "teamwork, unfair effort, communication, responsibility, real-life skills",
      followup: "Use your real experience."
    },
    {
      topic: "Would you rather be very organized or very creative?",
      support: "school life, future work, daily problems, personality, success",
      followup: "Say which quality helps more in real life."
    },
    {
      topic: "How important is sleep for teenagers?",
      support: "mood, health, learning, energy, focus",
      followup: "Explain what happens when teens sleep too little."
    },
    {
      topic: "Should every teen have one hobby that is offline?",
      support: "balance, rest, identity, real-life skills, mental health",
      followup: "Give examples of helpful offline hobbies."
    },
    {
      topic: "What are the best ways to make new friends?",
      support: "courage, common interests, first impressions, school, confidence",
      followup: "Give tips for shy students."
    },
    {
      topic: "Do teenagers need more privacy from parents?",
      support: "safety, trust, independence, rules, healthy limits",
      followup: "Explain where the balance should be."
    },
    {
      topic: "Should schools ban smartphones completely?",
      support: "distraction, emergencies, learning, responsibility, rules",
      followup: "Suggest a realistic rule."
    },
    {
      topic: "Would you rather have more free time or more money?",
      support: "teen life, adult life, happiness, pressure, priorities",
      followup: "Explain why your choice matters to you."
    },
    {
      topic: "What is one trend you do not understand?",
      support: "fashion, online behavior, slang, viral habits, identity",
      followup: "Explain why it feels strange to you."
    },
    {
      topic: "Should teenagers care about personal branding?",
      support: "image, reputation, future work, authenticity, social media",
      followup: "Explain whether image matters too much today."
    },
    {
      topic: "What is the hardest thing about being a teenager now?",
      support: "pressure, identity, comparison, school, future",
      followup: "Choose one main issue and develop it."
    },
    {
      topic: "Would you rather be the funniest person or the smartest person in the room?",
      support: "social influence, confidence, relationships, attention, value",
      followup: "Say which quality changes life more."
    },
    {
      topic: "Should school start later in the morning?",
      support: "sleep, schedules, transport, focus, student health",
      followup: "Say whether it would really help students."
    },
    {
      topic: "How much does appearance matter in first impressions?",
      support: "clothes, body language, confidence, bias, judgment",
      followup: "Explain why first impressions can be misleading."
    },
    {
      topic: "Is it okay to fail publicly?",
      support: "embarrassment, growth, confidence, mistakes, recovery",
      followup: "Describe how a person can recover."
    },
    {
      topic: "What skill will matter most in the future job market?",
      support: "communication, adaptability, creativity, tech skills, leadership",
      followup: "Explain why that skill will stay valuable."
    },
    {
      topic: "Should teens follow the news regularly?",
      support: "awareness, stress, misinformation, responsibility, balance",
      followup: "Say how much news feels healthy."
    },
    {
      topic: "Can gaming be a positive part of life?",
      support: "teamwork, fun, addiction, balance, learning",
      followup: "Explain why games are not simply good or bad."
    },
    {
      topic: "Would you rather text or talk face to face?",
      support: "honesty, comfort, speed, emotions, misunderstandings",
      followup: "Say when each option works better."
    },
    {
      topic: "What should a teenager do when they feel lost?",
      support: "support, habits, reflection, small steps, self-care",
      followup: "Give practical advice."
    },
    {
      topic: "Should schools teach debate skills?",
      support: "logic, confidence, respect, speaking, disagreement",
      followup: "Explain why debate is useful beyond school."
    },
    {
      topic: "What is better: learning through experience or through advice?",
      support: "mistakes, guidance, independence, growth, reflection",
      followup: "Use a real-life example."
    },
    {
      topic: "How can someone become more interesting to talk to?",
      support: "curiosity, listening, stories, opinions, confidence",
      followup: "Explain what makes conversations memorable."
    },
    {
      topic: "Should teenagers plan their future early?",
      support: "pressure, direction, freedom, exploration, change",
      followup: "Argue for balance, not extremes."
    },
    {
      topic: "What makes someone trustworthy?",
      support: "honesty, consistency, loyalty, actions, promises",
      followup: "Explain how trust is built or broken."
    },
    {
      topic: "Would you rather be popular or respected?",
      support: "attention, image, value, relationships, reputation",
      followup: "Explain which one lasts longer."
    },
    {
      topic: "How can students stay motivated when they are tired?",
      support: "discipline, breaks, routines, goals, self-control",
      followup: "Suggest practical study strategies."
    },
    {
      topic: "Is competition good for teenagers?",
      support: "grades, sports, pressure, growth, comparison",
      followup: "Explain when competition becomes useful or toxic."
    },
    {
      topic: "Should students be allowed to choose more of their subjects?",
      support: "freedom, maturity, interest, basic education, responsibility",
      followup: "Say what should stay compulsory."
    },
    {
      topic: "What role should technology play in friendships?",
      support: "connection, distance, habits, misunderstandings, support",
      followup: "Explain where tech helps and where it weakens friendship."
    },
    {
      topic: "What is one thing adults do not understand about teenagers?",
      support: "emotions, pressure, identity, school life, independence",
      followup: "Choose one issue and explain it clearly."
    },
    {
      topic: "Should teenagers try to stand out or fit in?",
      support: "identity, safety, confidence, peer pressure, belonging",
      followup: "Explain why one path feels easier."
    },
    {
      topic: "Would you rather give up music or social media for a month?",
      support: "habits, emotions, self-control, routine, entertainment",
      followup: "Say which one would be harder to lose."
    },
    {
      topic: "How can students improve speaking fluency faster?",
      support: "repetition, confidence, exposure, routine, output",
      followup: "Give a one-week fluency plan."
    },
    {
      topic: "Are teenagers too dependent on instant entertainment?",
      support: "boredom, patience, attention span, habits, choice",
      followup: "Explain whether boredom can be useful."
    },
    {
      topic: "What is a healthy way to react to criticism?",
      support: "emotions, ego, reflection, improvement, maturity",
      followup: "Explain the difference between useful criticism and rude comments."
    },
    {
      topic: "Should every teenager learn one practical life skill?",
      support: "cooking, budgeting, planning, first aid, time management",
      followup: "Say which skill matters most."
    },
    {
      topic: "Would you rather have a perfect memory or better communication skills?",
      support: "knowledge, relationships, influence, success, confidence",
      followup: "Explain which one changes life more."
    },
    {
      topic: "Is it better to have many friends or a few close friends?",
      support: "support, trust, social energy, depth, loyalty",
      followup: "Say what kind of social life suits you."
    },
    {
      topic: "What does independence look like for a teenager?",
      support: "responsibility, choices, trust, self-control, maturity",
      followup: "Give examples of small independent actions."
    },
    {
      topic: "Should students be taught how algorithms influence them?",
      support: "feeds, recommendations, attention, digital literacy, influence",
      followup: "Explain why this matters now."
    },
    {
      topic: "Would you rather always know the right answer or always ask the right question?",
      support: "curiosity, intelligence, communication, problem-solving, learning",
      followup: "Explain why questions can be powerful."
    },
    {
      topic: "What is one place where you think best?",
      support: "environment, mood, routine, silence, concentration",
      followup: "Explain why that place works for you."
    },
    {
      topic: "Should teens be expected to know what career they want?",
      support: "pressure, exploration, identity, planning, changing plans",
      followup: "Explain how realistic long-term planning is."
    },
    {
      topic: "How do trends influence identity?",
      support: "fashion, online culture, belonging, pressure, individuality",
      followup: "Explain where trends help and where they erase individuality."
    },
    {
      topic: "What is the best way to prepare for an important conversation?",
      support: "language, timing, emotions, confidence, planning",
      followup: "Use an example like apologizing or asking for help."
    },
    {
      topic: "Should teenagers spend less time comparing themselves to others?",
      support: "insecurity, confidence, motivation, social media, self-worth",
      followup: "Explain how comparison affects daily life."
    },
    {
      topic: "Would you rather be excellent at one thing or pretty good at many things?",
      support: "specialization, versatility, future success, identity, confidence",
      followup: "Say which path is smarter today."
    },
    {
      topic: "What makes a conversation boring?",
      support: "energy, listening, balance, detail, interest",
      followup: "Explain how to keep people engaged."
    },
    {
      topic: "Should students have more choice in how they are assessed?",
      support: "tests, projects, presentations, fairness, real ability",
      followup: "Say which type of assessment shows ability better."
    },
    {
      topic: "How important is it to know how to disagree politely?",
      support: "maturity, conflict, respect, communication, self-control",
      followup: "Give useful phrases or strategies."
    },
    {
      topic: "What does success mean for a teenager?",
      support: "happiness, progress, grades, money, balance",
      followup: "Create your own definition of success."
    },
    {
      topic: "Would you rather be more disciplined or more confident?",
      support: "self-belief, action, habits, growth, daily life",
      followup: "Say which one would help your life more right now."
    },
    {
      topic: "Can a person reinvent themselves?",
      support: "habits, image, effort, growth, social labels",
      followup: "Explain whether change is real or just performance."
    },
    {
      topic: "What should teens do more often without filming it?",
      support: "privacy, authenticity, kindness, attention, real life",
      followup: "Explain why not everything needs an audience."
    },
    {
      topic: "Should students learn to speak even when their grammar is imperfect?",
      support: "fluency, fear, confidence, progress, mistakes",
      followup: "Explain why perfection can slow people down."
    },
    {
      topic: "Would you rather have a very strict routine or total flexibility?",
      support: "productivity, stress, freedom, self-control, balance",
      followup: "Say which one helps people function better."
    },
    {
      topic: "How can a teenager become more resilient?",
      support: "setbacks, mindset, support, recovery, habits",
      followup: "Name habits that build resilience."
    },
    {
      topic: "What kind of advice do teenagers need less of?",
      support: "clichés, pressure, unrealistic expectations, adults, communication",
      followup: "Explain what advice sounds simple but is not helpful."
    },
    {
      topic: "Should schools teach students how to speak spontaneously?",
      support: "fluency, confidence, fear, real-life communication, speaking",
      followup: "Explain why unrehearsed speaking matters."
    },
    {
      topic: "Would you rather lose your phone for a week or your wallet for a week?",
      support: "habits, dependence, stress, routine, practical problems",
      followup: "Explain which loss would be more difficult."
    },
    {
      topic: "How can someone stop overthinking what others think?",
      support: "confidence, self-focus, perspective, habits, anxiety",
      followup: "Give advice for becoming less socially anxious."
    },
    {
      topic: "What is one modern invention teenagers underestimate?",
      support: "maps, messaging, translation, online tools, daily convenience",
      followup: "Explain why people notice it only when it disappears."
    },
    {
      topic: "Should teenagers have more unstructured time?",
      support: "burnout, creativity, boredom, overscheduling, freedom",
      followup: "Explain what happens when life is too planned."
    },
    {
      topic: "What is the difference between influence and pressure?",
      support: "friends, family, social media, choice, manipulation",
      followup: "Give examples of both."
    },
    {
      topic: "Would you rather know your future career now or keep it a mystery?",
      support: "certainty, freedom, pressure, planning, exploration",
      followup: "Say whether knowing early would help or trap you."
    },
    {
      topic: "How can teens use AI without becoming lazy thinkers?",
      support: "support tools, effort, reflection, independence, responsibility",
      followup: "Suggest rules for responsible AI use."
    },
    {
      topic: "Should being busy be seen as something impressive?",
      support: "productivity culture, stress, value, rest, image",
      followup: "Explain whether busyness equals success."
    },
    {
      topic: "What makes a personal goal realistic?",
      support: "time, systems, effort, motivation, small steps",
      followup: "Use one example goal."
    },
    {
      topic: "Would you rather be deeply understood by one person or admired by many people?",
      support: "connection, attention, loneliness, satisfaction, relationships",
      followup: "Explain which one matters more."
    },
    {
      topic: "How should teens respond when they make a mistake in public?",
      support: "embarrassment, ownership, recovery, growth, confidence",
      followup: "Describe the smartest next step."
    },
    {
      topic: "Do teenagers need more challenge or more support?",
      support: "growth, pressure, confidence, emotional safety, education",
      followup: "Say which one is missing more often."
    },
    {
      topic: "What type of school project actually teaches useful skills?",
      support: "teamwork, creativity, real tasks, responsibility, problem-solving",
      followup: "Describe your ideal project."
    },
    {
      topic: "Would you rather improve your speaking, writing, listening, or reading fastest?",
      support: "language goals, communication, confidence, usefulness, learning",
      followup: "Explain why that skill matters most to you."
    },
    {
      topic: "What is one conversation every teenager should learn how to handle?",
      support: "apology, boundaries, honesty, asking for help, conflict",
      followup: "Explain why that conversation is difficult."
    },
    {
      topic: "How can teens protect their attention in a world full of distractions?",
      support: "notifications, habits, environment, focus, routine",
      followup: "Suggest a realistic attention routine."
    },
    {
      topic: "Should teenagers care about building confidence before competence, or competence before confidence?",
      support: "preparation, self-belief, fear, growth, skill-building",
      followup: "Explain which should come first and why."
    },
    {
      topic: "What would make English speaking practice feel less scary?",
      support: "classroom atmosphere, repetition, support, expectations, mistakes",
      followup: "Describe the ideal teacher approach."
    }
  ];

  const starterSets = [
    [
      "Personally, I think...",
      "In my opinion...",
      "One reason is that...",
      "For example...",
      "Another point is...",
      "To sum up..."
    ],
    [
      "First of all...",
      "I would say that...",
      "From my point of view...",
      "For instance...",
      "On the other hand...",
      "In the end..."
    ],
    [
      "I believe that...",
      "What I mean is...",
      "A good example is...",
      "Besides that...",
      "That’s why...",
      "Overall..."
    ],
    [
      "To be honest...",
      "From my experience...",
      "One important thing is...",
      "This matters because...",
      "For me personally...",
      "In conclusion..."
    ]
  ];

  const timeButtons = document.querySelectorAll(".time-btn");
  const timerDisplay = document.getElementById("timerDisplay");
  const timerStatus = document.getElementById("timerStatus");
  const progressBar = document.getElementById("progressBar");

  const startBtn = document.getElementById("startBtn");
  const stopBtn = document.getElementById("stopBtn");
  const resetBtn = document.getElementById("resetBtn");

  const spinBtn = document.getElementById("spinBtn");
  const nextBtn = document.getElementById("nextBtn");

  const topicBadge = document.getElementById("topicBadge");
  const topicText = document.getElementById("topicText");
  const supportText = document.getElementById("supportText");
  const followupText = document.getElementById("followupText");
  const starterList = document.getElementById("starterList");

  let selectedMinutes = 1;
  let totalSeconds = 60;
  let remainingSeconds = 60;
  let timerInterval = null;
  let spinInterval = null;
  let lastTopicIndex = -1;

  const radius = 132;
  const circumference = 2 * Math.PI * radius;

  progressBar.style.strokeDasharray = `${circumference}`;
  progressBar.style.strokeDashoffset = "0";
  topicBadge.textContent = `${topics.length} topics`;

  function formatTime(seconds) {
    const min = Math.floor(seconds / 60).toString().padStart(2, "0");
    const sec = (seconds % 60).toString().padStart(2, "0");
    return `${min}:${sec}`;
  }

  function updateTimerUI() {
    timerDisplay.textContent = formatTime(remainingSeconds);
    const progress = remainingSeconds / totalSeconds;
    progressBar.style.strokeDashoffset = `${circumference * (1 - progress)}`;
    timerStatus.textContent = `Selected time: ${selectedMinutes} minute${selectedMinutes > 1 ? "s" : ""}`;
  }

  function stopTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  function startTimer() {
    if (timerInterval) return;

    if (remainingSeconds <= 0) {
      remainingSeconds = totalSeconds;
      updateTimerUI();
    }

    timerInterval = setInterval(() => {
      remainingSeconds -= 1;

      if (remainingSeconds <= 0) {
        remainingSeconds = 0;
        updateTimerUI();
        stopTimer();
        timerStatus.textContent = "Time is up. Stop and reflect.";
        return;
      }

      updateTimerUI();
    }, 1000);
  }

  function resetTimer() {
    stopTimer();
    remainingSeconds = totalSeconds;
    updateTimerUI();
  }

  function setMinutes(minutes) {
    selectedMinutes = minutes;
    totalSeconds = minutes * 60;
    remainingSeconds = totalSeconds;
    stopTimer();

    timeButtons.forEach((btn) => btn.classList.remove("active"));
    const activeBtn = document.querySelector(`.time-btn[data-minutes="${minutes}"]`);
    if (activeBtn) activeBtn.classList.add("active");

    updateTimerUI();
  }

  function randomIndex(max) {
    return Math.floor(Math.random() * max);
  }

  function getNewTopic() {
    let index;
    do {
      index = randomIndex(topics.length);
    } while (index === lastTopicIndex && topics.length > 1);

    lastTopicIndex = index;
    return topics[index];
  }

  function renderStarterSet() {
    const set = starterSets[randomIndex(starterSets.length)];
    starterList.innerHTML = "";

    set.forEach((starter) => {
      const chip = document.createElement("span");
      chip.className = "starter-chip";
      chip.textContent = starter;
      starterList.appendChild(chip);
    });
  }

  function showTopic(topicObj) {
    topicText.textContent = topicObj.topic;
    supportText.textContent = topicObj.support;
    followupText.textContent = topicObj.followup;
    renderStarterSet();
  }

  function spinTopic() {
    if (spinInterval) return;

    topicText.classList.add("flash");
    supportText.textContent = "ideas, examples, personal opinion, reasons, real life";
    followupText.textContent = "Get ready to speak.";

    let ticks = 0;

    spinInterval = setInterval(() => {
      const quickTopic = topics[randomIndex(topics.length)];
      topicText.textContent = quickTopic.topic;
      ticks += 1;

      if (ticks >= 14) {
        clearInterval(spinInterval);
        spinInterval = null;
        topicText.classList.remove("flash");

        const finalTopic = getNewTopic();
        showTopic(finalTopic);
      }
    }, 85);
  }

  timeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const minutes = Number(btn.dataset.minutes);
      setMinutes(minutes);
    });
  });

  startBtn.addEventListener("click", startTimer);
  stopBtn.addEventListener("click", stopTimer);
  resetBtn.addEventListener("click", resetTimer);

  spinBtn.addEventListener("click", spinTopic);
  nextBtn.addEventListener("click", spinTopic);

  updateTimerUI();
  renderStarterSet();
});