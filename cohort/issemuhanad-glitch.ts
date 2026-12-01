
interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const member: CohortMember = {
  name: "Isse",
  location: "Kenya",
  goals: [
    "Become a skilled full-stack software engineer",
    "Build professional web applications",
    "Improve my programming and problem-solving skills"
  ],
  githubUrl: "https://github.com/issemuhanad-glitch"
};

function introduce(member: CohortMember): string {
  return `Hi, my name is ${member.name}, I am from ${member.location}, and my goals are to ${member.goals.join(", ")}.`;
}

console.log(introduce(member));
