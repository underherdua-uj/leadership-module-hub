import { LeadershipModule } from '../types/leadership';

export const leadershipRules: LeadershipModule[] = [
  {
    id: 1,
    title: "Self-Awareness",
    category: "Personal",
    description: "The foundational skill of understanding your own emotions, triggers, and values.",
    explanation: `Self-awareness is the bedrock of leadership. It involves a deep understanding of one's own emotions, strengths, weaknesses, needs, and drives. Leaders with strong self-awareness are neither overly critical nor unrealistically hopeful. Instead, they are honest with themselves and others about how their feelings affect them, the people they work with, and their job performance.

Being self-aware also means knowing your "blind spots"—those areas where your behavior is perceived by others differently than you intend. It requires a constant habit of introspection and a willingness to seek out and accept honest feedback, even when it is uncomfortable.`,
    caseStudy: {
      title: "Satya Nadella's Cultural Transformation at Microsoft",
      description: "When Nadella took over, Microsoft was known for a competitive, 'know-it-all' culture. Nadella recognized that for the company to innovate, he first had to change his own leadership style and admit that he didn't have all the answers.",
      outcome: "By shifting to a 'learn-it-all' mindset rooted in self-awareness, Nadella revitalized Microsoft's culture, leading to a massive increase in market valuation and employee satisfaction."
    },
    keyTakeaways: [
      "Know your emotional triggers and how they impact others.",
      "Regularly solicit 'radical candor' from your team.",
      "Align your daily actions with your core values.",
      "Recognize when you are operating from fear versus growth."
    ],
    actionPlan: [
      "Schedule a 360-degree feedback session this month.",
      "Maintain a daily reflection journal for 10 minutes.",
      "Identify three specific triggers that cause stress and plan responses."
    ]
  },
  {
    id: 2,
    title: "Emotional Intelligence",
    category: "Personal",
    description: "Managing your own emotions and understanding the emotions of others to lead effectively.",
    explanation: `Emotional Intelligence (EQ) is the ability to recognize, understand, and manage your own emotions, while also recognizing and influencing the emotions of others. High EQ leaders are able to stay calm under pressure, resolve conflicts effectively, and inspire loyalty in their teams.

It consists of four main pillars: Self-Management, Social Awareness, Relationship Management, and the previously discussed Self-Awareness. Leaders with high EQ can read a room and adjust their communication style to suit the audience and the situation.`,
    caseStudy: {
      title: "PepsiCo and Indra Nooyi's Empathetic Leadership",
      description: "Indra Nooyi practiced 'Performance with Purpose,' focusing on the human element of business. She famously wrote over 400 letters to the parents of her senior executives to thank them for the gift of their children to the company.",
      outcome: "This deep emotional connection and recognition of the 'whole person' led to unprecedented loyalty and sustained growth during her tenure."
    },
    keyTakeaways: [
      "Practice the 'pause'—react with thought, not just emotion.",
      "Validate the feelings of your team members before jumping to solutions.",
      "Cultivate social awareness by observing non-verbal cues.",
      "Use empathy to build bridges during difficult conversations."
    ],
    actionPlan: [
      "In your next meeting, focus 80% on listening and 20% on speaking.",
      "Identify one team member who seems stressed and offer a support check-in.",
      "Practice deep breathing techniques when you feel a spike in frustration."
    ]
  },
  {
    id: 3,
    title: "Strategic Thinking",
    category: "Strategic",
    description: "Thinking long-term and planning for future success while navigating current complexities.",
    explanation: `Strategic thinking is the ability to see the 'big picture' and anticipate future trends, risks, and opportunities. It involves moving beyond day-to-day operations to understand the competitive landscape and how to position your organization for long-term success.

A strategic leader asks 'Why?' and 'What if?' rather than just 'How?' and 'When?'. They are able to synthesize complex information from multiple sources to create a coherent vision that others can follow.`,
    caseStudy: {
      title: "The Law of Navigation: Amundsen vs. Scott",
      description: "Roald Amundsen's successful expedition to the South Pole was the result of meticulous strategic planning—choosing dogs over horses and testing every piece of equipment beforehand—while Robert Falcon Scott relied on unproven technologies and poor logistics.",
      outcome: "Amundsen reached the pole and returned safely; Scott and his team perished due to a lack of strategic foresight and preparation."
    },
    keyTakeaways: [
      "Focus on the horizon, not just the obstacles in front of you.",
      "Use SWOT analysis to evaluate every major project.",
      "Encourage 'blue sky' thinking sessions with your team.",
      "Balance short-term wins with long-term objectives."
    ],
    actionPlan: [
      "Dedicate 2 hours every Friday to 'Deep Work' on long-term strategy.",
      "Research one emerging trend in your industry this week.",
      "Create a 3-year vision map for your current department."
    ],
    imageUrl: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/b5271dc7-48a5-4d36-aa36-c5171bc7fa2f/the-law-of-navigation-f0064f2d-1774843239294.webp"
  },
  {
    id: 4,
    title: "Communication",
    category: "Interpersonal",
    description: "Conveying ideas clearly and listening effectively to ensure alignment and trust.",
    explanation: `Effective communication is the lifeblood of leadership. It is not just about giving orders; it's about sharing a vision, listening to feedback, and ensuring that every member of the team understands their role and value.

Leaders must master various forms of communication: verbal, non-verbal, written, and digital. The goal is clarity, brevity, and impact. A great leader is also a great storyteller, using narratives to make complex goals relatable and inspiring.`,
    caseStudy: {
      title: "Howard Schultz and the Starbucks Transformation",
      description: "When Starbucks struggled in 2008, Howard Schultz returned as CEO and held a massive conference in New Orleans. He communicated a vulnerable and honest assessment of the company's failures directly to 10,000 store managers.",
      outcome: "By communicating with transparency and passion, he re-aligned the entire organization, leading to a historic turnaround in the brand's performance."
    },
    keyTakeaways: [
      "Be clear, not clever. Simplicity wins.",
      "Ensure your body language matches your message.",
      "Ask 'What did you hear?' to verify understanding.",
      "Use stories to make data memorable."
    ],
    actionPlan: [
      "Record yourself giving a 5-minute presentation and review it.",
      "Simplify your next team email to 3 key bullet points.",
      "Practice the 'Elevator Pitch' for your current main project."
    ]
  },
  {
    id: 5,
    title: "Conflict Resolution",
    category: "Interpersonal",
    description: "Managing disagreements and finding constructive solutions that strengthen relationships.",
    explanation: `Conflict is inevitable in any high-performing team. The leader's role is not to avoid conflict, but to manage it in a way that leads to growth and innovation. This requires neutrality, active listening, and a focus on interests rather than positions.

Effective conflict resolution involves identifying the root cause of the disagreement and facilitating a dialogue where all parties feel heard. It transforms friction into momentum.`,
    caseStudy: {
      title: "Nelson Mandela's Post-Apartheid Reconciliation",
      description: "Instead of seeking revenge, Mandela used the Truth and Reconciliation Commission to address the deep-seated conflicts in South Africa. He encouraged dialogue between oppressors and the oppressed.",
      outcome: "This radical approach to conflict resolution prevented a civil war and laid the foundation for a unified, 'Rainbow Nation'."
    },
    keyTakeaways: [
      "Address small conflicts before they become major issues.",
      "Focus on the problem, not the personality.",
      "Seek win-win solutions where possible.",
      "Be a mediator, not a judge."
    ],
    actionPlan: [
      "Schedule a 'clear the air' meeting for an ongoing tension.",
      "Use 'I feel' statements instead of 'You did' in your next tough chat.",
      "Read a book on 'Crucial Conversations' or 'Getting to Yes'."
    ]
  },
  {
    id: 6,
    title: "Decision Making",
    category: "Organizational",
    description: "Making timely and informed choices in the face of uncertainty and pressure.",
    explanation: `Effective decision-making is a core leadership competency. It requires a balance of speed and accuracy. In the modern business world, leaders rarely have all the information they would like before making a choice.

A good decision-maker uses data-driven insights combined with intuition and strategic goals. They understand the difference between reversible (Type 2) and irreversible (Type 1) decisions, and they adjust their speed and deliberation accordingly.`,
    caseStudy: {
      title: "Jeff Bezos and the 'Two-Door' Decision Rule",
      description: "Bezos famously categorized decisions into 'one-way doors' (irreversible, high-stakes) and 'two-way doors' (reversible, can be easily undone). He encouraged Amazon leaders to make 'two-way door' decisions quickly.",
      outcome: "This framework allowed Amazon to innovate rapidly and maintain its 'Day 1' culture by not getting bogged down in bureaucracy."
    },
    keyTakeaways: [
      "Identify if a decision is reversible or irreversible.",
      "Don't wait for 100% of the data—70% is often enough.",
      "Explain the 'Why' behind every major choice.",
      "Learn from every bad decision, don't just hide it."
    ],
    actionPlan: [
      "Apply the 70% rule to one project choice this week.",
      "Categorize your next three decisions as Type 1 or Type 2.",
      "Ask a peer to play 'devil's advocate' on your next big idea."
    ]
  },
  {
    id: 7,
    title: "Delegation",
    category: "Organizational",
    description: "Empowering others by assigning tasks and authority effectively to achieve team goals.",
    explanation: `Delegation is not just about getting things off your plate. It's about developing your team and increasing the overall capacity of your organization. A leader who doesn't delegate is a bottleneck.

Successful delegation involves matching the right task with the right person, providing clear instructions and expected outcomes, and giving the necessary authority to execute. It's about 'letting go' while maintaining accountability.`,
    caseStudy: {
      title: "General Stanley McChrystal and 'Team of Teams'",
      description: "In Iraq, McChrystal realized he couldn't make every decision for thousands of troops. He pushed authority down to the lowest possible level, empowering small teams to make choices based on real-time intelligence.",
      outcome: "This decentralized approach allowed the military to respond much faster to a changing enemy, leading to a major strategic shift in counter-insurgency."
    },
    keyTakeaways: [
      "Delegate authority, not just tasks.",
      "Provide the 'What' and 'Why', let them decide the 'How'.",
      "Match the challenge level to the individual's skill.",
      "Avoid micromanaging—trust but verify."
    ],
    actionPlan: [
      "Identify two recurring tasks you can hand over this week.",
      "Set clear 'Definition of Success' for a delegated task.",
      "Schedule a 15-minute check-in, not a 'takeover'."
    ]
  },
  {
    id: 8,
    title: "Empathy",
    category: "Interpersonal",
    description: "The ability to understand and share the feelings of another person to build strong bonds.",
    explanation: `Empathy is the key to building a high-trust culture. It is the ability to see the world from another person's perspective and to treat them with compassion. Empathetic leaders are better at resolving conflicts, mentoring others, and building inclusive teams.

It is not the same as sympathy. Sympathy is 'feeling for' someone, while empathy is 'feeling with' them. This emotional resonance creates a sense of psychological safety where employees feel valued as human beings.`,
    caseStudy: {
      title: "The Law of Connection: Southwest Airlines and Herb Kelleher",
      description: "Herb Kelleher built an airline based on a 'Warrior Spirit' and a 'Servant's Heart.' He spent time on the front lines, helping baggage handlers and flight attendants, truly listening to their challenges.",
      outcome: "Southwest became the most consistently profitable airline in history, largely due to a culture of deep employee loyalty and mutual respect."
    },
    keyTakeaways: [
      "Practice perspective-taking before making judgments.",
      "Listen to understand, not just to respond.",
      "Acknowledge the emotions behind someone's words.",
      "Lead with compassion, even when delivering tough news."
    ],
    actionPlan: [
      "Start every 1-on-1 by asking 'How are you?' and really listening.",
      "Identify a team member's personal 'win' and celebrate it.",
      "Reflect on a recent disagreement from the other person's point of view."
    ],
    imageUrl: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/b5271dc7-48a5-4d36-aa36-c5171bc7fa2f/connection-and-trust-6585c99c-1774843238806.webp"
  },
  {
    id: 9,
    title: "Integrity",
    category: "Personal",
    description: "The quality of being honest and having strong moral principles; consistency in actions and values.",
    explanation: `Integrity is the foundation of trust in leadership. It means doing the right thing even when no one is watching. A leader with integrity is consistent in their actions and their values, and they hold themselves to the same standards they set for others.

When a leader lacks integrity, the entire team loses confidence. Trust is hard to build but very easy to break. Integrity requires moral courage—the willingness to stand up for what is right even when it is unpopular or costly.`,
    caseStudy: {
      title: "Johnson & Johnson and the Tylenol Crisis",
      description: "In 1982, several people died after taking cyanide-laced Tylenol. CEO James Burke chose to pull all Tylenol products off the shelves—at a cost of over $100 million—putting public safety above corporate profit.",
      outcome: "This act of integrity saved the brand's reputation and became the gold standard for crisis management and ethical leadership."
    },
    keyTakeaways: [
      "Always follow through on your promises.",
      "Admit your mistakes quickly and take responsibility.",
      "Be transparent in your decision-making processes.",
      "Never compromise your core values for a short-term win."
    ],
    actionPlan: [
      "Review your recent decisions—did they align with your stated values?",
      "Apologize for a small, recent oversight or broken promise.",
      "Publicly credit a team member for an idea you initially shared."
    ]
  },
  {
    id: 10,
    title: "Resilience",
    category: "Personal",
    description: "The capacity to recover quickly from difficulties; toughness and persistence in the face of setbacks.",
    explanation: `Resilience is the ability to bounce back from adversity. Every leader will face setbacks, failures, and crises. The hallmark of a great leader is not that they never fail, but that they use failure as a stepping stone to growth.

Resilient leaders maintain a positive, yet realistic, outlook. They manage their stress levels and build a strong support system. They are persistent in their pursuit of the vision, even when the path is difficult.`,
    caseStudy: {
      title: "Abraham Lincoln's Path to the Presidency",
      description: "Lincoln faced numerous business failures, the loss of loved ones, and multiple electoral defeats before becoming the 16th President of the United States. He persisted through the darkest days of the Civil War.",
      outcome: "His resilience preserved the Union and abolished slavery, cementing his place as one of the greatest leaders in history."
    },
    keyTakeaways: [
      "Adopt a growth mindset: failures are just feedback.",
      "Build a 'personal board of directors' for support.",
      "Focus on what you can control, not what you can't.",
      "Practice self-care to maintain your emotional reserves."
    ],
    actionPlan: [
      "Analyze a recent 'failure' for three specific lessons learned.",
      "Start a daily gratitude practice to build positive resilience.",
      "Identify your 'primary stressor' and create a management plan."
    ]
  },
  {
    id: 11,
    title: "Visionary Thinking",
    category: "Strategic",
    description: "Creating a compelling and inspiring vision for the future of the organization.",
    explanation: `Visionary thinking is the ability to see a future that does not yet exist and to inspire others to work together to bring it to life. A visionary leader is not just a dreamer; they are a communicator and a strategist who can make the vision relatable and achievable.

The goal of a visionary leader is to create a shared purpose that motivates the team beyond their daily tasks. It's about moving from 'what we do' to 'why we do it.'`,
    caseStudy: {
      title: "Martin Luther King Jr. and the 'I Have a Dream' Speech",
      description: "Dr. King's vision was not just a list of policy changes. It was a vivid, emotional, and powerful description of a future where all people were treated equally.",
      outcome: "His vision galvanized the Civil Rights Movement, led to landmark legislation, and continues to inspire millions of people around the world."
    },
    keyTakeaways: [
      "Make your vision clear, concise, and compelling.",
      "Align the team's goals with the overall vision.",
      "Be consistent in your communication of the vision.",
      "Show how each person's work contributes to the vision."
    ],
    actionPlan: [
      "Write a one-page vision statement for your current project.",
      "Share your vision with a trusted peer and get feedback.",
      "Identify three specific ways to communicate the vision this week."
    ]
  },
  {
    id: 12,
    title: "Adaptability",
    category: "Personal",
    description: "Being open to change and adjusting strategies to meet new challenges and opportunities.",
    explanation: `Adaptability is the ability to change course when necessary. In a rapidly changing world, leaders who are fixed in their ways are likely to fall behind. An adaptable leader is open to new ideas, willing to experiment, and able to pivot when the data suggests a change is needed.

Adaptability requires a combination of flexibility and curiosity. It's about being comfortable with uncertainty and seeing change as an opportunity for growth rather than a threat.`,
    caseStudy: {
      title: "The Pivot of Netflix: From DVDs to Streaming",
      description: "Netflix started as a DVD-by-mail service. When the founders realized that the future was in streaming, they pivoted their entire business model, even though it meant competing with their own successful service.",
      outcome: "This adaptability allowed Netflix to become a dominant force in the entertainment industry and changed the way we consume media."
    },
    keyTakeaways: [
      "Be open to new ideas and perspectives.",
      "Experiment with new ways of doing things.",
      "Be willing to change course when necessary.",
      "Foster a culture of curiosity and learning."
    ],
    actionPlan: [
      "Identify one process that is no longer working and brainstorm a new approach.",
      "Ask a team member for an alternative perspective on a project.",
      "Try a new tool or technique this week to improve your productivity."
    ]
  },
  {
    id: 13,
    title: "Coaching & Mentoring",
    category: "Interpersonal",
    description: "Developing the potential of others by providing guidance, support, and feedback.",
    explanation: `Coaching and mentoring are essential for building a high-performing team. A leader who is a good coach and mentor focuses on the growth and development of their team members, rather than just their immediate performance.

Coaching is about helping someone improve their skills and performance in their current role. Mentoring is about providing guidance and support for their long-term career growth. Both require active listening, asking powerful questions, and providing constructive feedback.`,
    caseStudy: {
      title: "Bill Campbell: The 'Trillion Dollar Coach'",
      description: "Bill Campbell was a legendary coach who mentored some of the most successful leaders in Silicon Valley, including Steve Jobs, Larry Page, and Sergey Brin. He focused on building strong teams and helping leaders develop their EQ.",
      outcome: "His coaching helped create some of the most innovative and successful companies in the world, and his legacy continues to influence leadership today."
    },
    keyTakeaways: [
      "Focus on the growth and development of your team members.",
      "Practice active listening and ask powerful questions.",
      "Provide constructive feedback that is specific and actionable.",
      "Be a mentor and a coach, not just a manager."
    ],
    actionPlan: [
      "Schedule a coaching session with a team member this week.",
      "Ask a team member about their long-term career goals.",
      "Identify one skill you can help a team member develop."
    ],
    imageUrl: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/b5271dc7-48a5-4d36-aa36-c5171bc7fa2f/mentorship-and-growth-eb1292c3-1774843239245.webp"
  },
  {
    id: 14,
    title: "Problem Solving",
    category: "Strategic",
    description: "Finding creative and effective solutions to complex challenges and obstacles.",
    explanation: `Problem-solving is a critical skill for any leader. It involves identifying the root cause of a problem, gathering and analyzing data, and developing and implementing a solution. A good problem-solver is also a creative thinker who can see opportunities where others see obstacles.

Problem-solving requires a combination of analytical and creative thinking. It's about being able to break down a complex problem into smaller, manageable parts and finding innovative ways to address them.`,
    caseStudy: {
      title: "The Apollo 13 Mission: A Masterclass in Problem Solving",
      description: "When an oxygen tank exploded on the Apollo 13 spacecraft, the ground crew at NASA had to find a way to bring the astronauts home safely. They used their collective problem-solving skills to overcome a series of life-threatening challenges.",
      outcome: "Their ability to think creatively and work together under extreme pressure saved the lives of the astronauts and became a classic example of effective problem-solving."
    },
    keyTakeaways: [
      "Identify the root cause of the problem.",
      "Gather and analyze data to inform your decisions.",
      "Think creatively and be open to new ideas.",
      "Collaborate with others to find the best solution."
    ],
    actionPlan: [
      "Identify a recurring problem in your work and use the '5 Whys' technique to find the root cause.",
      "Brainstorm at least three possible solutions to a current challenge.",
      "Gather feedback on a proposed solution from a diverse group of people."
    ]
  },
  {
    id: 15,
    title: "Time Management",
    category: "Organizational",
    description: "Organizing and prioritizing tasks to maximize productivity and achieve goals efficiently.",
    explanation: `Time management is essential for any leader who wants to be productive and effective. It involves setting goals, prioritizing tasks, and managing your time in a way that allows you to focus on the most important activities.

A good time manager is also a good delegator who knows how to say 'no' to non-essential tasks. It's about being intentional with your time and focusing on the activities that will have the greatest impact on your goals.`,
    caseStudy: {
      title: "Dwight D. Eisenhower and the Eisenhower Matrix",
      description: "General and President Dwight D. Eisenhower was known for his incredible productivity. He used a simple 2x2 matrix to prioritize tasks based on their urgency and importance.",
      outcome: "His time management system helped him lead the Allied forces in WWII and serve two terms as President, and it remains a popular tool for productivity today."
    },
    keyTakeaways: [
      "Set clear goals and prioritize your tasks.",
      "Manage your time intentionally and avoid distractions.",
      "Learn to say 'no' to non-essential tasks.",
      "Delegate tasks whenever possible."
    ],
    actionPlan: [
      "Use the Eisenhower Matrix to prioritize your tasks for the day.",
      "Identify one activity that is wasting your time and eliminate it.",
      "Time-block your calendar for your most important tasks."
    ]
  },
  {
    id: 16,
    title: "Team Building",
    category: "Interpersonal",
    description: "Fostering collaboration and unity within a group to achieve shared goals.",
    explanation: `Team building is the process of creating a cohesive and high-performing team. It involves building trust, fostering communication, and aligning the team's goals with the organization's vision.

A good team builder is also a good leader who knows how to motivate and inspire their team members. It's about creating a culture of collaboration and respect where everyone feels valued and supported.`,
    caseStudy: {
      title: "The All Blacks and 'No Dickheads' Policy",
      description: "The New Zealand national rugby team, the All Blacks, has a legendary team-building policy that focuses on character and culture. They believe that even the most talented player is not worth having on the team if they are not a good person.",
      outcome: "This focus on character and culture has helped the All Blacks become one of the most successful sports teams in history, with a winning record that is unparalleled."
    },
    keyTakeaways: [
      "Foster a culture of collaboration and respect.",
      "Build trust and open communication.",
      "Align the team's goals with the organization's vision.",
      "Celebrate the team's successes and learn from their failures."
    ],
    actionPlan: [
      "Identify one way to foster a more collaborative culture in your team.",
      "Plan a team-building activity that focuses on building trust and communication.",
      "Recognize a team member's contribution to a recent success."
    ]
  },
  {
    id: 17,
    title: "Influence & Persuasion",
    category: "Interpersonal",
    description: "Moving others toward a specific goal or viewpoint by building rapport and making a compelling case.",
    explanation: `Influence and persuasion are essential skills for any leader who wants to be effective and achieve their goals. It involves building rapport, making a compelling case, and inspiring others to take action.

A good influencer is also a good listener who knows how to understand others' perspectives and motivations. It's about being able to build relationships and win others over to your way of thinking.`,
    caseStudy: {
      title: "Robert Cialdini and the Six Principles of Persuasion",
      description: "Psychologist Robert Cialdini identified six universal principles of persuasion: reciprocity, scarcity, authority, consistency, liking, and consensus.",
      outcome: "His work has been used by leaders and marketers around the world to influence and persuade others, and it remains a foundational text on the subject."
    },
    keyTakeaways: [
      "Build rapport and trust with others.",
      "Make a compelling case for your ideas.",
      "Understand others' perspectives and motivations.",
      "Use the principles of persuasion to influence others."
    ],
    actionPlan: [
      "Identify one way to build rapport with a key stakeholder.",
      "Practice using one of the principles of persuasion in your next pitch.",
      "Ask a peer for feedback on your influence and persuasion skills."
    ]
  },
  {
    id: 18,
    title: "Accountability",
    category: "Organizational",
    description: "Taking responsibility for actions and results and ensuring that others do the same.",
    explanation: `Accountability is the foundation of a high-performing culture. It involves taking responsibility for your actions and results, and ensuring that others do the same.

A good leader is also an accountable leader who knows how to set clear expectations and hold themselves and others to them. It's about creating a culture of ownership and responsibility where everyone is committed to achieving the team's goals.`,
    caseStudy: {
      title: "Ray Dalio and 'Radical Transparency' at Bridgewater",
      description: "Ray Dalio built a culture of 'radical transparency' at Bridgewater Associates, where everyone is encouraged to be honest and open about their mistakes and failures.",
      outcome: "This focus on accountability and transparency has helped Bridgewater become one of the most successful hedge funds in the world, with a culture that is both rigorous and supportive."
    },
    keyTakeaways: [
      "Take responsibility for your actions and results.",
      "Set clear expectations for yourself and others.",
      "Hold yourself and others accountable for their performance.",
      "Foster a culture of ownership and responsibility."
    ],
    actionPlan: [
      "Identify one way to be more accountable in your work.",
      "Set clear expectations for a team member on a current project.",
      "Hold a debrief session after a project to discuss successes and failures."
    ]
  },
  {
    id: 19,
    title: "Innovation",
    category: "Strategic",
    description: "Encouraging and implementing new ideas to drive growth and improvement.",
    explanation: `Innovation is the lifeblood of any successful organization. It involves encouraging and implementing new ideas to drive growth and improvement.

A good innovation leader is also a creative thinker who knows how to foster a culture of curiosity and experimentation. It's about being open to new ideas and willing to take risks to achieve the organization's goals.`,
    caseStudy: {
      title: "Steve Jobs and the Innovation Culture at Apple",
      description: "Steve Jobs built a culture of innovation at Apple, where everyone was encouraged to think differently and challenge the status quo.",
      outcome: "This focus on innovation helped Apple become one of the most successful and influential companies in the world, with a reputation for creating products that are both beautiful and functional."
    },
    keyTakeaways: [
      "Foster a culture of curiosity and experimentation.",
      "Encourage new ideas and perspectives.",
      "Be open to taking risks to achieve goals.",
      "Celebrate the successes and learn from the failures of innovation."
    ],
    actionPlan: [
      "Identify one way to foster a more innovative culture in your team.",
      "Plan a brainstorming session to generate new ideas for a current project.",
      "Reward a team member for an unconventional or innovative idea."
    ]
  },
  {
    id: 20,
    title: "Active Listening",
    category: "Interpersonal",
    description: "Concentrating on what is being said to understand the speaker's perspective and feelings.",
    explanation: `Active listening is a critical skill for any leader who wants to be effective and build strong relationships. It involves concentrating on what is being said to understand the speaker's perspective and feelings.

A good active listener is also a patient and empathetic leader who knows how to build trust and rapport with others. It's about being able to listen without judgment and provide feedback that is both supportive and constructive.`,
    caseStudy: {
      title: "Oprah Winfrey and the Power of Active Listening",
      description: "Oprah Winfrey is known for her incredible ability to listen and connect with others. She uses her active listening skills to build trust and rapport with her guests and audience.",
      outcome: "Her ability to listen and connect with others has helped her become one of the most successful and influential people in the world, with a reputation for being both empathetic and authentic."
    },
    keyTakeaways: [
      "Concentrate on what is being said to understand the speaker's perspective.",
      "Listen without judgment and provide supportive feedback.",
      "Build trust and rapport with others through active listening.",
      "Practice patience and empathy in your conversations."
    ],
    actionPlan: [
      "Practice active listening in your next meeting or conversation.",
      "Summarize what you heard to the speaker to verify understanding.",
      "Ask clarifying questions to gain a deeper understanding of the speaker's perspective."
    ]
  },
  {
    id: 21,
    title: "Cultural Competence",
    category: "Interpersonal",
    description: "Interacting effectively with people of different cultures and backgrounds.",
    explanation: `Cultural competence is an essential skill for any leader who wants to be effective and inclusive. It involves interacting effectively with people of different cultures and backgrounds.

A good culturally competent leader is also an empathetic and inclusive leader who knows how to build trust and rapport with people from all walks of life. It's about being able to understand and respect different perspectives and cultures.`,
    caseStudy: {
      title: "The Inclusive Leadership of Satya Nadella",
      description: "Satya Nadella has been praised for his inclusive leadership at Microsoft, where he has focused on building a culture of empathy and belonging for all employees.",
      outcome: "This focus on cultural competence and inclusion has helped Microsoft become one of the most successful and innovative companies in the world, with a culture that is both diverse and supportive."
    },
    keyTakeaways: [
      "Interact effectively with people of different cultures and backgrounds.",
      "Build trust and rapport with people from all walks of life.",
      "Understand and respect different perspectives and cultures.",
      "Foster a culture of empathy and belonging for all employees."
    ],
    actionPlan: [
      "Identify one way to be more culturally competent in your work.",
      "Attend a cultural awareness workshop or event.",
      "Ask a team member from a different background for their perspective on a project."
    ]
  },
  {
    id: 22,
    title: "Negotiation",
    category: "Organizational",
    description: "Finding win-win solutions in business deals and disagreements to achieve goals.",
    explanation: `Negotiation is a critical skill for any leader who wants to be effective and achieve their goals. It involves finding win-win solutions in business deals and disagreements.

A good negotiator is also a strategic and empathetic leader who knows how to build rapport and trust with others. It's about being able to understand others' perspectives and motivations and finding a solution that is both fair and beneficial.`,
    caseStudy: {
      title: "Chris Voss and 'Never Split the Difference'",
      description: "Former FBI hostage negotiator Chris Voss identified several universal principles of negotiation, including active listening, tactical empathy, and building rapport.",
      outcome: "His work has been used by leaders and negotiators around the world to achieve win-win solutions in high-stakes situations, and it remains a foundational text on the subject."
    },
    keyTakeaways: [
      "Find win-win solutions in business deals and disagreements.",
      "Build rapport and trust with others through negotiation.",
      "Understand others' perspectives and motivations.",
      "Use the principles of negotiation to achieve goals."
    ],
    actionPlan: [
      "Identify one way to be more effective in your next negotiation.",
      "Practice using one of the principles of negotiation in your next business deal.",
      "Ask a peer for feedback on your negotiation skills."
    ]
  },
  {
    id: 23,
    title: "Change Management",
    category: "Organizational",
    description: "Leading teams through transitions and changes smoothly to achieve goals.",
    explanation: `Change management is an essential skill for any leader who wants to be effective and achieve their goals. It involves leading teams through transitions and changes smoothly.

A good change management leader is also a strategic and empathetic leader who knows how to build trust and rapport with others. It's about being able to understand others' perspectives and motivations and finding a way to make the change both positive and productive.`,
    caseStudy: {
      title: "John Kotter and the Eight-Step Process for Leading Change",
      description: "Professor John Kotter identified an eight-step process for leading change, including creating a sense of urgency, building a guiding coalition, and developing a vision and strategy.",
      outcome: "His work has been used by leaders and organizations around the world to lead successful changes and transitions, and it remains a foundational text on the subject."
    },
    keyTakeaways: [
      "Lead teams through transitions and changes smoothly.",
      "Build trust and rapport with others through change management.",
      "Understand others' perspectives and motivations.",
      "Use the principles of change management to achieve goals."
    ],
    actionPlan: [
      "Identify one way to be more effective in your next change management project.",
      "Practice using one of the principles of change management in your next transition.",
      "Ask a peer for feedback on your change management skills."
    ]
  },
  {
    id: 24,
    title: "Empowerment",
    category: "Interpersonal",
    description: "Giving others the authority and autonomy to make decisions and take action.",
    explanation: `Empowerment is an essential skill for any leader who wants to be effective and build a high-performing team. It involves giving others the authority and autonomy to make decisions and take action.

A good empowerment leader is also a trusting and supportive leader who knows how to build rapport and trust with others. It's about being able to provide others with the resources and support they need to be successful and giving them the freedom to make their own choices.`,
    caseStudy: {
      title: "The Law of Empowerment: Ford and Alan Mulally",
      description: "Alan Mulally empowered his team at Ford to make decisions and take action, even in the face of a major crisis. He focused on building a culture of trust and transparency.",
      outcome: "This focus on empowerment helped Ford avoid a government bailout and become one of the most successful and profitable car companies in the world."
    },
    keyTakeaways: [
      "Give others the authority and autonomy to make decisions.",
      "Build trust and rapport with others through empowerment.",
      "Provide others with the resources and support they need.",
      "Foster a culture of trust and transparency."
    ],
    actionPlan: [
      "Identify one way to be more empowering in your work.",
      "Delegate a decision-making task to a team member this week.",
      "Ask a team member for their input on a project or decision."
    ],
    imageUrl: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/b5271dc7-48a5-4d36-aa36-c5171bc7fa2f/empowerment-and-sacrifice-4d4577e1-1774843239812.webp"
  },
  {
    id: 25,
    title: "Ethical Leadership",
    category: "Organizational",
    description: "Leading with integrity and honesty and making choices that are both fair and beneficial.",
    explanation: `Ethical leadership is an essential skill for any leader who wants to be effective and build a high-trust culture. It involves leading with integrity and honesty and making choices that are both fair and beneficial.

A good ethical leader is also a principled and transparent leader who knows how to build trust and rapport with others. It's about being able to stand up for what is right and making choices that are consistent with your values.`,
    caseStudy: {
      title: "Patagonia and Yvon Chouinard's Ethical Leadership",
      description: "Yvon Chouinard built a culture of ethical leadership at Patagonia, where the company's mission is to 'build the best product, cause no unnecessary harm, and use business to inspire and implement solutions to the environmental crisis.'",
      outcome: "This focus on ethical leadership has helped Patagonia become one of the most successful and respected outdoor clothing companies in the world, with a reputation for being both profitable and sustainable."
    },
    keyTakeaways: [
      "Lead with integrity and honesty.",
      "Make choices that are both fair and beneficial.",
      "Build trust and rapport with others through ethical leadership.",
      "Foster a culture of transparency and accountability."
    ],
    actionPlan: [
      "Identify one way to be more ethical in your work.",
      "Review your recent decisions to ensure they are consistent with your values.",
      "Ask a peer for feedback on your ethical leadership skills."
    ]
  }
];