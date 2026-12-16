/* Career Studio | Competency Interview Toolkit V2.1.1 | © 2026 Cory Burk */
"use strict";
const RETIRED = {"Strategic Alignment": ["Tell me about a time you built a plan that had to ladder up to a broader organizational goal. How did you ensure alignment?", "Describe a situation where your team's work drifted from strategic priorities. What did you do?", "You inherit a project mid-stream and discover it no longer supports this year's strategy. Walk me through your first two weeks."], "Strategic Planning": ["Walk me through a decision where you had to choose among several viable options. How did you evaluate them?", "Tell me about a recommendation you made to leadership that required weighing significant trade-offs.", "Leadership asks you to recommend one of three vendors by Friday, and the data you have is incomplete. What is your approach?"], "Comprehensive Analysis": ["Describe a complex problem you analyzed where several important factors were outside your control.", "Tell me about a time your initial analysis missed an important factor. How did you catch it?", "A product launch is underperforming. Sales blames marketing; marketing blames pricing. How do you diagnose what is actually happening?"], "Relationship Development": ["Tell me about a working relationship you had to build from a difficult start.", "Describe how you built credibility with a team or department you had never worked with before.", "You join a team where your predecessor damaged trust with a key partner group. What do your first 30 days look like?"], "Effective Participation": ["Give me an example of a team where you were not the leader. What did you contribute?", "Tell me about a time you had to step up into leadership mid-project  -  or deliberately step back and follow.", "You are the most experienced person on a team led by someone junior to you. How do you operate?"], "Group Facilitation": ["Describe a meeting or working session you designed and ran. What made it work?", "Tell me about a time you had to get a stuck or conflicted group to a decision.", "You are facilitating a session in which two senior stakeholders are talking past each other. What do you do in the moment?"], "Stakeholder Management": ["Tell me about a project with stakeholders whose interests genuinely conflicted.", "Describe a time you had to bring a resistant stakeholder along.", "Your project benefits one department but creates significant work for another. How do you get both aligned?"], "Principled Leadership": ["Tell me about a time doing the right thing conflicted with hitting a goal.", "Describe a decision where your principles were tested by pressure from above or from a client.", "Your manager asks you to present numbers in a way that is technically true but misleading. What do you do?"], "Adaptability & Change Leadership": ["Tell me about a major change you had to lead others through  -  not just survive yourself.", "Describe a time a plan you were personally invested in was overturned. What did you do next?", "Your team learns of a reorganization that eliminates a project they have worked on for six months, and you have one week's notice. What is your plan?"], "Emotional Intelligence": ["Tell me about a time you misread a situation or a person, and how you recovered.", "Describe a high-pressure moment where managing your own reaction mattered as much as the work.", "A teammate's performance drops suddenly and they seem withdrawn. How do you approach it?"], "Ethical Advocacy": ["Tell me about a time you raised a concern that others preferred to leave alone.", "Describe a situation where you saw something wrong and had to decide whether to escalate.", "You discover a peer is inflating results in a report that has already gone to a client. What do you do?"], "Financial and Accounting Acumen": ["Tell me about a decision you made or influenced using financial data.", "Describe a time financial analysis changed your recommendation.", "You are handed a P&L for a business line you do not know. What do you look at first, and why?"], "Data Analytics": ["Walk me through an analysis you built that changed a decision.", "Tell me about a time the data contradicted the popular opinion. What did you do?", "A stakeholder asks for a dashboard 'to see everything.' How do you turn that into something useful?"], "Operations": ["Tell me about a process you improved. How did you find the problem, and how did you measure the fix?", "Describe a time you had to balance cost, quality, and speed  -  and could not have all three.", "A recurring handoff between two teams keeps failing. How do you diagnose and fix it?"], "Market Analysis": ["Tell me about a time you assessed a market or competitive landscape to inform a real decision.", "Describe an opportunity or threat you spotted before others did.", "A new entrant undercuts your product by 30 percent. Leadership wants your read in 48 hours. What do you do?"], "Economy Knowledge": ["Tell me about a time macroeconomic conditions changed how you or your organization operated.", "Describe how an economic trend factored into an analysis or recommendation you made.", "Interest rates rise sharply mid-year. How would that change the plan for a business like ours?"], "Strategic Networks": ["Tell me about a professional relationship you built deliberately that later mattered.", "How have you used professional communities or associations in your own development?", "You are entering an industry where you know no one. What is your 90-day networking plan?"], "Technical Agility": ["Tell me about a time you adopted a new technology or tool to solve a business problem.", "Describe how you have used AI or automation to change how work gets done.", "Your team's manual reporting eats two days per week. How do you evaluate and implement a fix?"], "Articulation": ["Tell me about a complex topic you had to explain to a non-expert audience.", "Describe a piece of writing you produced that had to persuade or align people.", "You must summarize a 40-page analysis for an executive in one page. How do you decide what stays?"], "Presentation": ["Tell me about the highest-stakes presentation you have given. How did you prepare?", "Describe a presentation that did not land. What did you change afterward?", "Ten minutes before presenting, you learn your audience has changed from analysts to executives. What do you change?"], "Interpersonal Communication": ["Tell me about a time you realized mid-conversation that you had misunderstood someone.", "Describe working closely with someone whose communication style clashed with yours.", "A colleague consistently interprets your directness as hostility. How do you fix the dynamic?"], "Crucial Conversations": ["Tell me about a conversation you knew would be difficult but had anyway.", "Describe a time you delivered a message someone truly did not want to hear.", "A high performer's behavior is hurting the team, and they do not see it. Walk me through the conversation."], "Drives Results": ["Tell me about a goal you hit despite a serious obstacle. What was the obstacle, and what did you do?", "Describe a time you missed a target. What happened, and what did you change?", "Halfway through the quarter you are 40 percent behind plan. Walk me through your next two weeks."], "Manages Complexity": ["Tell me about the messiest problem you have untangled  -  one with contradictory information or too many moving parts.", "Describe a time two credible sources told you opposite things. How did you resolve it?", "You receive three reports on the same issue that disagree with each other, and a decision is due Monday. What do you do?"], "Customer Focus": ["Tell me about a time you changed a plan or product because of something you learned from a customer.", "Describe a customer relationship you turned around.", "A key customer asks for something that is bad for them and expensive for you. How do you handle it?"], "Manages Ambiguity": ["Tell me about a project you started before the goal, the scope, or the owner was clear.", "Describe a time you had to make a call with material information missing.", "You are assigned to 'figure out our approach' to a new market with no brief and no precedent. What do your first two weeks look like?"], "Persuades": ["Tell me about a time you changed the mind of someone senior to you.", "Describe a proposal you sold to a skeptical audience. What was their objection, and what moved them?", "A stakeholder has publicly opposed your recommendation, and you have 30 minutes with them before the decision meeting. What do you do?"], "Decision Quality": ["Walk me through the best decision you have made with incomplete information. What made it good?", "Tell me about a decision you got wrong. What did your process miss?", "You face two options  -  one safe with modest upside, one risky with high upside  -  and the decision is due today. How do you decide?"], "Nimble Learning": ["Tell me about a time you had to get competent at something fast because the job demanded it.", "Describe an experiment you ran that failed. What did you take from it?", "You are handed a workstream in a domain you have never touched, with a client meeting in ten days. What is your plan?"], "Plans and Aligns": ["Tell me about a complex piece of work you planned end-to-end. How did you sequence it?", "Describe a time your plan collided with another team's priorities. How did you resolve it?", "You are given a deliverable with a fixed date and dependencies on two teams you do not control. How do you plan it?"], "Ensures Accountability": ["Tell me about a time you had to address a teammate or vendor who was not delivering.", "Describe how you kept a commitment when circumstances turned against it  -  or renegotiated it honestly.", "A peer's late inputs are about to make you miss a committed date. What do you do, and when?"], "Being Resilient": ["Tell me about the biggest professional setback you have had. What did the following month look like?", "Describe a period of sustained pressure. How did you keep performing?", "A deal or project you have led for six months dies for reasons outside your control, and your team is deflated. What do you do?"], "Action Oriented": ["Tell me about a time you moved on an opportunity before anyone asked you to.", "Describe the last thing you shipped that others thought needed more study.", "You spot a problem that is nobody's job to fix, and your plate is already full. What do you do?"], "Cultivates Innovation": ["Tell me about something genuinely new you introduced  -  a product, process, or approach. Where did the idea come from?", "Describe a time you championed someone else's unconventional idea.", "Your team's approach works fine but has not changed in five years, and a competitor is experimenting loudly. What do you do?"], "Collaborates": ["Tell me about a piece of work that only succeeded because of a partnership across teams.", "Describe a time you had to deliver with a team whose goals conflicted with yours.", "You need data and hours from a team that gets no credit for helping you. How do you get their genuine cooperation?"], "Optimizes Work Processes": ["Tell me about a process you redesigned. What was wrong with it, and how do you know the redesign worked?", "Describe a time you eliminated work entirely rather than doing it faster.", "You inherit a weekly process that takes your team a full day, and nobody remembers why it exists. What do you do?"], "Directs Work": ["Tell me about a time you delegated something important. How did you set it up?", "Describe a time someone you assigned work to was struggling. What did you do?", "You are leading a five-person workstream with one week to deliver and uneven skill levels. How do you allocate and manage?"], "Business Insight": ["Tell me about a time your understanding of how the business makes money changed a recommendation you made.", "Describe an insight about a market or a customer's economics that others had missed.", "You join a new company. What do you do in the first 30 days to understand how it actually makes money?"], "Instills Trust": ["Tell me about a time you delivered bad news to someone whose confidence you needed to keep.", "Describe a time you kept a commitment at real cost  -  or admitted a mistake before anyone caught it.", "You discover an error in analysis you already presented, and a decision was made partly on it. What do you do?"], "Situational Adaptability": ["Tell me about a time you realized mid-meeting that your approach was not working. What did you change, live?", "Describe adjusting your style for two very different audiences on the same topic.", "Your carefully prepared data walkthrough is losing an executive audience in the first five minutes. What do you do?"]};

const RETIRED_SCREENS = {
core:["What would previous employers say are your best qualities? (In other words: what is your greatest strength?)","What is your greatest weakness  -  and what are you doing to improve it?"],"consultant": ["Why consulting, and why now in your career?", "Describe the kind of problem you most want to spend your first year working on  -  and what makes you credible on it."], "product": ["Why product management, and what product do you most admire for how it is managed?", "In your own words, what does a product manager own  -  and deliberately not own?"], "fpa": ["Why corporate finance rather than banking or consulting?", "Which part of the planning cycle interests you most, and why?"], "ib": ["Why investment banking, knowing the demands of the associate role?", "Which industry group interests you, and what is a recent deal in it you have followed?"], "marketing": ["Why brand and marketing, and which brand's strategy have you followed closely?", "Tell me about a marketing decision you would have made differently, and why."], "ops": ["Why operations, and what draws you to the process side of business?", "Describe an operation you admire and what makes it excellent."], "strategy": ["Why an internal strategy role rather than consulting?", "Name a strategic move by a company this year you thought was smart  -  or a mistake. Defend your read."], "bizdev": ["Why business development, and what kind of partnerships energize you?", "Walk me through how you would qualify whether a partnership is worth pursuing."], "analytics": ["Why analytics leadership rather than a purely technical track?", "Tell me about a time a stakeholder asked the wrong question of the data. How should that be handled?"], "ldp": ["Why a rotational program rather than a direct role?", "Which rotation or function do you expect to find hardest, and why?"]};

const DEFS = {
  "Strategic Alignment":{src:"core",def:"Develop action plans that align with organizational goals and strategic priorities."},
  "Strategic Planning":{src:"core",def:"Use strategic planning and critical thinking to discern among alternatives and devise recommendations."},
  "Comprehensive Analysis":{src:"core",def:"Analyze complex situations by identifying and accounting for controllable and uncontrollable factors."},
  "Relationship Development":{src:"core",def:"Engage in and maintain positive relationships with individuals and teams."},
  "Effective Participation":{src:"core",def:"Participate effectively as a member of teams, as both leader and member."},
  "Group Facilitation":{src:"core",def:"Facilitate a group and motivate individuals to work together in teams."},
  "Stakeholder Management":{src:"core",def:"Balance diverse interests to align individuals and groups to an organization's mission and strategic goals."},
  "Principled Leadership":{src:"core",def:"Use principle-based leadership to ensure ethical decision-making and effective management."},
  "Adaptability & Change Leadership":{src:"core",def:"Navigate ambiguity and lead individuals or teams through transitions using change management and coaching principles."},
  "Emotional Intelligence":{src:"core",def:"Demonstrate emotional intelligence through self-awareness, empathy, and interpersonal insight."},
  "Ethical Advocacy":{src:"core",def:"Take a stand on ethical issues to uphold professional, personal, and organizational integrity."},
  "Financial and Accounting Acumen":{src:"core",def:"Interpret, explain, and use financial and accounting information to make decisions."},
  "Data Analytics":{src:"core",def:"Utilize analytics to assess trends, support decision-making, and improve outcomes."},
  "Operations":{src:"core",def:"Use fundamental principles of operations management and problem-solving as a basis for action and leadership."},
  "Market Analysis":{src:"core",def:"Evaluate industry trends, competitive landscapes, and consumer dynamics to identify strategic opportunities."},
  "Economy Knowledge":{src:"core",def:"Demonstrate knowledge of economic indicators, market forces, and fiscal policies and their strategic impact."},
  "Strategic Networks":{src:"core",def:"Engages in network development, professional organizations, and skill-set development in areas of career interest."},
  "Technical Agility":{src:"core",def:"Adapt to and leverage emerging technologies and digital tools to solve complex business challenges."},
  "Articulation":{src:"core",def:"Communicate clearly and effectively through verbal and written formats."},
  "Presentation":{src:"core",def:"Prepare and deliver clear, concise, and applicable business presentations."},
  "Interpersonal Communication":{src:"core",def:"Demonstrate interpersonal communication through listening, hearing, and responding effectively to others."},
  "Crucial Conversations":{src:"core",def:"Recognize when crucial conversations are needed and effectively navigate and lead them."},
  "Drives Results":{src:"role",def:"Consistently achieves results, even under tough circumstances."},
  "Manages Complexity":{src:"role",def:"Makes sense of high-volume and sometimes contradictory information to solve problems."},
  "Customer Focus":{src:"role",def:"Builds strong customer relationships and delivers customer-centric solutions."},
  "Manages Ambiguity":{src:"role",def:"Operates effectively when the path forward is unclear; makes progress without all the answers."},
  "Persuades":{src:"role",def:"Uses compelling arguments to gain the support and commitment of others."},
  "Decision Quality":{src:"role",def:"Makes well-informed, timely decisions that keep the organization moving forward."},
  "Nimble Learning":{src:"role",def:"Learns quickly when facing new situations; experiments to find workable solutions."},
  "Plans and Aligns":{src:"role",def:"Plans and prioritizes work to meet commitments aligned with organizational goals."},
  "Ensures Accountability":{src:"role",def:"Holds self and others to clear commitments; sets standards, tracks progress, and addresses slippage early."},
  "Being Resilient":{src:"role",def:"Rebounds from setbacks and adversity when facing difficult situations."},
  "Action Oriented":{src:"role",def:"Takes on new opportunities and tough challenges with urgency, energy, and enthusiasm."},
  "Cultivates Innovation":{src:"role",def:"Creates new and better ways for the organization to be successful."},
  "Collaborates":{src:"role",def:"Builds partnerships and works across boundaries to achieve shared objectives."},
  "Optimizes Work Processes":{src:"role",def:"Knows the most effective and efficient processes to get things done, with continuous improvement focus."},
  "Directs Work":{src:"role",def:"Provides clear direction, delegates appropriately, and removes obstacles so work gets done."},
  "Business Insight":{src:"role",def:"Applies knowledge of the business, market, and value drivers to advance goals and decisions."},
  "Instills Trust":{src:"role",def:"Gains the confidence of others through honesty, integrity, and authenticity."},
  "Situational Adaptability":{src:"role",def:"Adapts approach and demeanor in real time to match the shifting demands of different situations."},
};

const ROLES = {
core:{label:"Strengths & Weaknesses  -  Top Behavioral Stories",gates:["Instills Trust"],stages:{
  screen:["Instills Trust"],
  hm:["Drives Results","Being Resilient"],
  panel:["Collaborates","Crucial Conversations","Comprehensive Analysis"],
  final:["Situational Adaptability","Nimble Learning","Instills Trust"]}},

  consultant:{label:"Management Consultant",gates:["Comprehensive Analysis","Manages Complexity"],
    stages:{screen:["Presentation"],hm:["Strategic Planning","Comprehensive Analysis"],
      panel:["Comprehensive Analysis","Manages Complexity","Manages Ambiguity"],final:["Persuades","Manages Complexity"]}},
  product:{label:"Product Manager",gates:["Customer Focus","Stakeholder Management"],
    stages:{screen:["Nimble Learning"],hm:["Strategic Alignment","Customer Focus"],
      panel:["Stakeholder Management","Data Analytics","Customer Focus"],final:["Decision Quality","Stakeholder Management"]}},
  fpa:{label:"Corporate Finance / FP&A",gates:["Financial and Accounting Acumen"],
    stages:{screen:["Articulation"],hm:["Financial and Accounting Acumen","Comprehensive Analysis"],
      panel:["Plans and Aligns","Drives Results","Financial and Accounting Acumen"],final:["Ensures Accountability"]}},
  ib:{label:"Investment Banking Associate",gates:["Financial and Accounting Acumen","Being Resilient"],
    stages:{screen:["Presentation"],hm:["Financial and Accounting Acumen","Drives Results"],
      panel:["Being Resilient","Action Oriented","Financial and Accounting Acumen"],final:["Ensures Accountability","Being Resilient"]}},
  marketing:{label:"Brand / Marketing Manager",gates:["Market Analysis","Customer Focus"],
    stages:{screen:["Presentation"],hm:["Market Analysis","Customer Focus"],
      panel:["Data Analytics","Cultivates Innovation","Market Analysis"],final:["Collaborates","Customer Focus"]}},
  ops:{label:"Operations & Supply Chain Manager",gates:["Operations","Optimizes Work Processes"],
    stages:{screen:["Adaptability & Change Leadership"],hm:["Operations","Comprehensive Analysis"],
      panel:["Optimizes Work Processes","Directs Work","Operations"],final:["Ensures Accountability","Optimizes Work Processes"]}},
  strategy:{label:"Corporate Strategy / BizOps",gates:["Strategic Planning","Manages Ambiguity"],
    stages:{screen:["Persuades"],hm:["Strategic Planning","Business Insight"],
      panel:["Market Analysis","Manages Ambiguity","Strategic Planning"],final:["Strategic Alignment","Manages Ambiguity"]}},
  bizdev:{label:"Business Development Manager",gates:["Persuades","Drives Results"],
    stages:{screen:["Strategic Networks"],hm:["Persuades","Drives Results"],
      panel:["Stakeholder Management","Crucial Conversations","Persuades"],final:["Instills Trust","Drives Results"]}},
  analytics:{label:"Analytics / BI Manager",gates:["Data Analytics","Articulation"],
    stages:{screen:["Articulation"],hm:["Data Analytics","Manages Complexity"],
      panel:["Technical Agility","Decision Quality","Data Analytics"],final:["Nimble Learning","Articulation"]}},
  ldp:{label:"Leadership Development Program (General Mgmt)",gates:["Adaptability & Change Leadership","Nimble Learning"],
    stages:{screen:["Situational Adaptability"],hm:["Adaptability & Change Leadership","Drives Results"],
      panel:["Effective Participation","Nimble Learning","Adaptability & Change Leadership"],final:["Emotional Intelligence","Nimble Learning"]}},
};

const STAGE_LABEL = {screen:"1 · Initial Screen",hm:"2 · Hiring Manager / Leader",panel:"3 · Team / Panel",final:"4 · Final / Readiness"};

const BARS = [
{n:1,l:"Insufficient evidence",a:"No relevant example or reasoning; contribution or outcome unclear."},
{n:2,l:"Developing evidence",a:"Relevant example or approach, but contribution, reasoning or outcome needs clarification."},
{n:3,l:"Strong evidence",a:"Clear relevant evidence, personal contribution, sound reasoning and credible outcome or learning appropriate to the question."},
{n:4,l:"Exceptional evidence",a:"Specific, convincing evidence and thoughtful judgment appropriate to the role and career stage; explains trade-offs, impact or learning without exaggeration."}];
const BARS_TEXT = BARS.map(b=>`${b.n} = ${b.l}: ${b.a}`).join("\n");
const RUBRIC = "competency-evidence-v2.0";
const ROLE_QUESTION_OVERRIDES = {
core: {
 "Instills Trust": [
  "What's the biggest misconception your coworkers have about you  -  and why do they think that?",
  "Tell me about a time you had to admit you were wrong to your team.",
  "Describe a time you were criticized unfairly. How did you respond?"],
 "Drives Results": [
  "Give me an example of a time when you had to go above and beyond to get a job done.",
  "Tell me about a time when you had to juggle several projects at the same time. How did you organize your time, and what was the result?",
  "Tell me about a goal you didn't meet. What happened?"],
 "Being Resilient": [
  "Tell me about a time you failed. How did you deal with the situation?",
  "Tell me about a time you received challenging feedback. How did you deal with it?",
  "Tell me about a time you missed an important deadline."],
 "Collaborates": [
  "Tell me about one of your favorite experiences working with a team and the contributions you made.",
  "Tell me about a time when you led by example. What did you do, and how did others react?",
  "Tell me about a conflict with a coworker and how it got resolved."],
 "Crucial Conversations": [
  "Describe a time when there was a breakdown in communication. What did you do?",
  "Tell me about a time you disagreed with your manager. What did you do?",
  "Describe a time you had to deliver bad news to someone senior."],
 "Comprehensive Analysis": [
  "Tell me about a time when you had to analyze information. Why were you analyzing it, and what was your process?",
  "Describe an analysis you did that reached an unpopular conclusion.",
  "Tell me about a time your analysis turned out to be wrong. How did you find out?"],
 "Situational Adaptability": [
  "Can you share an experience where a project dramatically shifted direction at the last minute? What did you do?",
  "Describe adapting your style to an environment that didn't fit it.",
  "Tell me about a decision you would take back. Why?"],
 "Nimble Learning": [
  "When was the last time you asked for direct feedback from a superior?",
  "Tell me about learning something quickly under pressure to solve a problem.",
  "Describe a time you changed your mind about something important."],
}};
