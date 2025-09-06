export interface DemocracyEvent {
  month: number;
  day: number;
  year: number;
  title: string;
  description: string;
  category: 'voting_rights' | 'civil_rights' | 'womens_rights' | 'labor_rights' | 'constitutional' | 'international' | 'founding' | 'human_rights' | 'indigenous_rights' | 'lgbtq_rights' | 'disability_rights' | 'reproductive_rights' | 'criminal_justice' | 'representation' | 'anti_corruption' | 'democratic_reform';
}

export const democracyHistory: DemocracyEvent[] = [
  // January
  {
    month: 1,
    day: 1,
    year: 1863,
    title: "Emancipation Proclamation",
    description: "President Abraham Lincoln issued the Emancipation Proclamation, freeing enslaved people in rebellious states and marking a crucial step toward equal rights for all Americans.",
    category: 'civil_rights'
  },
  {
    month: 1,
    day: 15,
    year: 1870,
    title: "First African American Senator",
    description: "Hiram Revels became the first African American to serve in the U.S. Senate, representing Mississippi and breaking barriers in political representation.",
    category: 'civil_rights'
  },
  {
    month: 1,
    day: 23,
    year: 1964,
    title: "24th Amendment Ratified",
    description: "The 24th Amendment was ratified, prohibiting poll taxes in federal elections and removing economic barriers to voting.",
    category: 'voting_rights'
  },
  
  // February
  {
    month: 2,
    day: 3,
    year: 1870,
    title: "15th Amendment Ratified",
    description: "The 15th Amendment was ratified, prohibiting denial of voting rights based on race, color, or previous servitude.",
    category: 'voting_rights'
  },
  {
    month: 2,
    day: 26,
    year: 1869,
    title: "First African American in Congress",
    description: "Jefferson Franklin Long became the first African American to speak on the floor of the U.S. House of Representatives.",
    category: 'civil_rights'
  },
  
  // March
  {
    month: 3,
    day: 7,
    year: 1965,
    title: "Bloody Sunday",
    description: "Civil rights marchers were brutally attacked on the Edmund Pettus Bridge in Selma, Alabama, galvanizing support for voting rights legislation.",
    category: 'civil_rights'
  },
  {
    month: 3,
    day: 31,
    year: 1776,
    title: "Abigail Adams' Letter",
    description: "Abigail Adams wrote to her husband John Adams asking him to 'remember the ladies' in forming the new government, advocating for women's rights.",
    category: 'womens_rights'
  },
  
  // April
  {
    month: 4,
    day: 4,
    year: 1968,
    title: "Fair Housing Act Signed",
    description: "The Fair Housing Act was signed into law, prohibiting discrimination in housing based on race, color, religion, or national origin.",
    category: 'civil_rights'
  },
  {
    month: 4,
    day: 19,
    year: 1775,
    title: "Battles of Lexington and Concord",
    description: "The first battles of the American Revolution began the fight for independence and democratic self-governance.",
    category: 'constitutional'
  },
  
  // May
  {
    month: 5,
    day: 17,
    year: 1954,
    title: "Brown v. Board Decision",
    description: "The Supreme Court declared racial segregation in public schools unconstitutional in Brown v. Board of Education.",
    category: 'civil_rights'
  },
  {
    month: 5,
    day: 21,
    year: 1919,
    title: "House Passes 19th Amendment",
    description: "The U.S. House of Representatives passed the 19th Amendment granting women the right to vote.",
    category: 'womens_rights'
  },
  
  // June
  {
    month: 6,
    day: 4,
    year: 1919,
    title: "Senate Passes 19th Amendment",
    description: "The U.S. Senate passed the 19th Amendment, sending women's suffrage to the states for ratification.",
    category: 'womens_rights'
  },
  {
    month: 6,
    day: 15,
    year: 1215,
    title: "Magna Carta Signed",
    description: "The Magna Carta was signed in England, establishing the principle that no one, including the king, is above the law.",
    category: 'constitutional'
  },
  {
    month: 6,
    day: 23,
    year: 1972,
    title: "Title IX Enacted",
    description: "Title IX was enacted, prohibiting sex-based discrimination in education and opening doors for women in sports and academics.",
    category: 'womens_rights'
  },
  
  // July
  {
    month: 7,
    day: 2,
    year: 1964,
    title: "Civil Rights Act Signed",
    description: "President Lyndon B. Johnson signed the Civil Rights Act of 1964, outlawing discrimination in public places and employment.",
    category: 'civil_rights'
  },
  {
    month: 7,
    day: 4,
    year: 1776,
    title: "Declaration of Independence",
    description: "The Continental Congress approved the Declaration of Independence, establishing that 'all men are created equal' with unalienable rights.",
    category: 'constitutional'
  },
  {
    month: 7,
    day: 26,
    year: 1990,
    title: "Americans with Disabilities Act",
    description: "The Americans with Disabilities Act was signed, ensuring equal rights and access for people with disabilities.",
    category: 'civil_rights'
  },
  
  // August
  {
    month: 8,
    day: 6,
    year: 1965,
    title: "Voting Rights Act Signed",
    description: "President Lyndon B. Johnson signed the Voting Rights Act into law, securing voting rights without racial discrimination.",
    category: 'voting_rights'
  },
  {
    month: 8,
    day: 18,
    year: 1920,
    title: "19th Amendment Ratified",
    description: "The 19th Amendment was ratified, granting women the constitutional right to vote after decades of struggle.",
    category: 'womens_rights'
  },
  {
    month: 8,
    day: 28,
    year: 1963,
    title: "March on Washington",
    description: "The March on Washington for Jobs and Freedom took place, where Martin Luther King Jr. delivered his 'I Have a Dream' speech.",
    category: 'civil_rights'
  },
  
  // September
  {
    month: 9,
    day: 17,
    year: 1787,
    title: "Constitution Signed",
    description: "The U.S. Constitution was signed in Philadelphia, creating the framework for American democracy with checks and balances.",
    category: 'constitutional'
  },
  {
    month: 9,
    day: 22,
    year: 1862,
    title: "Preliminary Emancipation Proclamation",
    description: "President Lincoln announced the preliminary Emancipation Proclamation, warning that enslaved people would be freed in rebel states.",
    category: 'civil_rights'
  },
  
  // October
  {
    month: 10,
    day: 7,
    year: 1964,
    title: "Free Speech Movement",
    description: "The Free Speech Movement began at UC Berkeley, defending students' rights to political speech and assembly on campus.",
    category: 'civil_rights'
  },
  {
    month: 10,
    day: 24,
    year: 1945,
    title: "UN Charter Takes Effect",
    description: "The United Nations Charter took effect, establishing an international organization dedicated to peace and human rights.",
    category: 'international'
  },
  
  // November
  {
    month: 11,
    day: 2,
    year: 1920,
    title: "First Presidential Election with Women Voters",
    description: "The first presidential election was held in which women could vote nationwide, with over 8 million women casting ballots.",
    category: 'womens_rights'
  },
  {
    month: 11,
    day: 6,
    year: 1888,
    title: "Secret Ballot Adopted",
    description: "Massachusetts became the first state to adopt the Australian (secret) ballot system, ensuring voter privacy and reducing corruption.",
    category: 'voting_rights'
  },
  {
    month: 11,
    day: 19,
    year: 1863,
    title: "Gettysburg Address",
    description: "President Lincoln delivered the Gettysburg Address, redefining the Civil War as a struggle for democracy and equality.",
    category: 'constitutional'
  },
  
  // December
  {
    month: 12,
    day: 1,
    year: 1955,
    title: "Montgomery Bus Boycott Begins",
    description: "Rosa Parks' arrest sparked the Montgomery Bus Boycott, a pivotal moment in the Civil Rights Movement that lasted 381 days.",
    category: 'civil_rights'
  },
  {
    month: 12,
    day: 6,
    year: 1865,
    title: "13th Amendment Ratified",
    description: "The 13th Amendment was ratified, officially abolishing slavery throughout the United States.",
    category: 'civil_rights'
  },
  {
    month: 12,
    day: 15,
    year: 1791,
    title: "Bill of Rights Ratified",
    description: "The Bill of Rights was ratified, guaranteeing fundamental freedoms including speech, religion, press, and assembly.",
    category: 'constitutional'
  }
];

export function getTodaysHistoryEvent(date?: Date): DemocracyEvent | null {
  const today = date || new Date();
  const month = today.getMonth() + 1; // getMonth() returns 0-11
  const day = today.getDate();
  
  const event = democracyHistory.find(event => event.month === month && event.day === day);
  return event || null;
}

export function getRandomHistoryEvent(): DemocracyEvent {
  const randomIndex = Math.floor(Math.random() * democracyHistory.length);
  return democracyHistory[randomIndex];
}

export function getEventsByCategory(category: DemocracyEvent['category']): DemocracyEvent[] {
  return democracyHistory.filter(event => event.category === category);
}