const developers = [
  {
    id: 1,
    name: "Amara Johnson",
    track: "Frontend",
    skills: ["HTML", "CSS", "JavaScript", "React"],
    projects: { completed: 8, ongoing: 2 },
    isAvailable: true,
    mentor: { name: "Sarah Chen", specialty: "React" }
  },
  {
    id: 2,
    name: "Chidi Okafor",
    track: "Backend",
    skills: ["Python", "Django", "SQL"],
    projects: { completed: 5, ongoing: 3 },
    isAvailable: false,
    mentor: { name: "James Udo", specialty: "System Design" }
  },
  {
    id: 3,
    name: "Fatima Hassan",
    track: "Frontend",
    skills: ["HTML", "CSS", "JavaScript", "Vue", "TypeScript"],
    projects: { completed: 10, ongoing: 1 },
    isAvailable: true,
    mentor: null
  },
  {
    id: 4,
    name: "Emeka Nwosu",
    track: "Mobile",
    skills: ["Dart", "Flutter"],
    projects: { completed: 3, ongoing: 1 },
    isAvailable: true,
    mentor: { name: "Femi Adeyemi", specialty: "Mobile Architecture" }
  },
  {
    id: 5,
    name: "Zara Ahmed",
    track: "Backend",
    skills: ["Node.js", "Express", "MongoDB", "GraphQL"],
    projects: { completed: 7, ongoing: 2 },
    isAvailable: true,
    mentor: null
  },
  {
    id: 6,
    name: "Grace Eze",
    track: "Frontend",
    skills: [],
    projects: { completed: 0, ongoing: 0 },
    isAvailable: false,
    mentor: { name: "Sarah Chen", specialty: "React" }
  }
];

const buildProfileCard = ({ name, track, skills, projects, isAvailable, mentor }) => {
  const availability = isAvailable ? "Available" : "Not Available";
  const mentorName = mentor?.name ?? "No mentor assigned";
  const skillsList = skills.length > 0 ? skills.join(", ") : "No skills listed yet";
  return `
Name: ${name}
Track: ${track}
Status: ${availability}
Skills: ${skillsList}
Projects Completed: ${projects.completed} | Ongoing: ${projects.ongoing}
Mentor: ${mentorName}
---`;
};

developers.map(buildProfileCard).forEach(card => console.log(card));

const allSkills = developers.flatMap(({ skills }) => skills);
const uniqueSkills = [...new Set(allSkills)].sort();
console.log(uniqueSkills);

const uniqueTracks = [...new Set(developers.map(({ track }) => track))];
const trackSummary = uniqueTracks.map(track => {
  const trackDevs = developers.filter(dev => dev.track === track);
  const available = trackDevs.filter(({ isAvailable }) => isAvailable).length;
  const totalCompleted = trackDevs.reduce((sum, { projects }) => sum + projects.completed, 0);
  return `Track: ${track} | Developers: ${trackDevs.length} | Available: ${available} | Total Completed Projects: ${totalCompleted}`;
});
trackSummary.forEach(summary => console.log(summary));

const addDeveloper = (arr, newDeveloper) => [...arr, newDeveloper];

const newDeveloper = {
  id: 7,
  name: "Tolu Adebayo",
  track: "Frontend",
  skills: ["HTML", "CSS", "JavaScript", "React", "Next.js"],
  projects: { completed: 4, ongoing: 2 },
  isAvailable: true,
  mentor: { name: "Sarah Chen", specialty: "React" }
};

const updatedDevelopers = addDeveloper(developers, newDeveloper);
console.log(`Original array length: ${developers.length}`);
console.log(`New array length: ${updatedDevelopers.length}`);

const updateDeveloper = (arr, id, updates) =>
  arr.map(dev => dev.id === id ? { ...dev, ...updates } : dev);

const emekaUpdates = {
  skills: ["Dart", "Flutter", "Kotlin", "Swift"],
  isAvailable: false
};

const developersAfterUpdate = updateDeveloper(developers, 4, emekaUpdates);
const updatedEmeka = developersAfterUpdate.find(({ id }) => id === 4);
console.log(updatedEmeka);

const mentorWorkload = developers.reduce((acc, { mentor }) => {
  const mentorName = mentor?.name ?? "Unassigned";
  acc[mentorName] = (acc[mentorName] ?? 0) + 1;
  return acc;
}, {});
console.log(mentorWorkload);

const ranked = [...developers]
  .sort(({ projects: a }, { projects: b }) => (b.completed + b.ongoing) - (a.completed + a.ongoing))
  .map(({ name, projects }, index) => {
    const position = index < 3 ? ["1st", "2nd", "3rd"][index] : `#${index + 1}`;
    return `${position} ${name} - Total Projects: ${projects.completed + projects.ongoing}`;
  });
ranked.forEach(entry => console.log(entry));
