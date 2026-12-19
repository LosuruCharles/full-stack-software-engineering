// cohort/<your-github-usergitname>.ts

interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string; // optional
}

const me: CohortMember = {
  name: "Losuru",
  location: "Kenya",
  goals: [
    "Build full-stack web apps with TypeScript",
    "Design and ship reliable databases and APIs",
    "Apply software skills to monitoring and evaluation work",
  ],
  githubUrl: "https://github.com/LosuruCharles",
};

// 3. One-sentence introduction
function introduce(member: CohortMember): string {
  const goals = member.goals.join(", ");
  return `Hi, I'm ${member.name} from ${member.location} and my goals are: ${goals}.`;
}

console.log(introduce(me));