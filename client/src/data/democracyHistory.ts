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
    year: 1808,
    title: "U.S. Bans Transatlantic Slave Trade",
    description: "The United States officially ended the legal importation of enslaved Africans, taking an early step toward human rights.",
    category: 'human_rights'
  },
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
    day: 4,
    year: 1975,
    title: "Indian Self-Determination Act",
    description: "This act empowered Native American tribes to manage federal programs directly, advancing Indigenous sovereignty and self-governance.",
    category: 'indigenous_rights'
  },
  {
    month: 1,
    day: 12,
    year: 1932,
    title: "Hattie Caraway First Elected Female Senator",
    description: "Hattie Caraway became the first woman to win a U.S. Senate seat by election, breaking barriers in political representation.",
    category: 'representation'
  },
  {
    month: 1,
    day: 16,
    year: 1883,
    title: "Pendleton Civil Service Reform Act",
    description: "This act introduced merit-based hiring for government jobs, reducing corruption and strengthening democratic institutions.",
    category: 'anti_corruption'
  },
  {
    month: 1,
    day: 20,
    year: 2021,
    title: "Kamala Harris Sworn as Vice President",
    description: "Kamala Harris became the first woman, first Black person, and first South Asian person to serve as Vice President of the United States.",
    category: 'representation'
  },
  {
    month: 1,
    day: 22,
    year: 1973,
    title: "Roe v. Wade Decision",
    description: "The Supreme Court recognized a constitutional right to abortion, expanding reproductive freedom (later overturned in 2022).",
    category: 'reproductive_rights'
  },
  {
    month: 1,
    day: 29,
    year: 2009,
    title: "Lilly Ledbetter Fair Pay Act",
    description: "This act strengthened workers' ability to fight pay discrimination, advancing gender equality in the workplace.",
    category: 'womens_rights'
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
    day: 5,
    year: 1993,
    title: "Family and Medical Leave Act",
    description: "This act provided job-protected unpaid leave for family or medical needs, supporting worker rights and family welfare.",
    category: 'labor_rights'
  },
  {
    month: 2,
    day: 12,
    year: 1909,
    title: "NAACP Founded",
    description: "The National Association for the Advancement of Colored People was founded, organizing national advocacy for racial justice and equal rights.",
    category: 'civil_rights'
  },
  {
    month: 2,
    day: 25,
    year: 1870,
    title: "Hiram Revels First African American Senator",
    description: "Hiram Revels was sworn in as the first African American U.S. Senator, representing Mississippi and marking the first Black representation in the Senate.",
    category: 'representation'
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
    day: 9,
    year: 1964,
    title: "New York Times v. Sullivan",
    description: "This Supreme Court decision protected freedom of the press by limiting libel suits by public officials, strengthening First Amendment rights.",
    category: 'constitutional'
  },
  {
    month: 3,
    day: 16,
    year: 2015,
    title: "Oregon Enacts Automatic Voter Registration",
    description: "Oregon became the first state to implement automatic voter registration, pioneering efforts to expand voter access nationwide.",
    category: 'democratic_reform'
  },
  {
    month: 3,
    day: 17,
    year: 1980,
    title: "Refugee Act",
    description: "This act established modern U.S. refugee protections, demonstrating America's commitment to humanitarian values and human rights.",
    category: 'human_rights'
  },
  {
    month: 3,
    day: 18,
    year: 1963,
    title: "Gideon v. Wainwright",
    description: "The Supreme Court guaranteed the right to legal counsel for defendants in criminal cases, strengthening due process protections.",
    category: 'criminal_justice'
  },
  {
    month: 3,
    day: 27,
    year: 1985,
    title: "Tennessee v. Garner",
    description: "This Supreme Court decision restricted police use of deadly force against fleeing suspects, advancing constitutional protections.",
    category: 'criminal_justice'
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
    day: 8,
    year: 1913,
    title: "17th Amendment Ratified",
    description: "The 17th Amendment was ratified, requiring direct election of U.S. Senators by the people, strengthening democratic representation.",
    category: 'democratic_reform'
  },
  {
    month: 4,
    day: 9,
    year: 1866,
    title: "Civil Rights Act of 1866",
    description: "This act guaranteed birthright citizenship and equal rights regardless of race, laying the foundation for equal protection under law.",
    category: 'civil_rights'
  },
  {
    month: 4,
    day: 11,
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
    category: 'founding'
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
    day: 17,
    year: 2004,
    title: "Massachusetts Legalizes Same-Sex Marriage",
    description: "Massachusetts became the first state to recognize same-sex marriage, pioneering marriage equality in America.",
    category: 'lgbtq_rights'
  },
  {
    month: 5,
    day: 20,
    year: 1993,
    title: "National Voter Registration Act",
    description: "This act expanded voter registration opportunities, including at DMVs, making it easier for Americans to participate in democracy.",
    category: 'voting_rights'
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
    day: 2,
    year: 1924,
    title: "Indian Citizenship Act",
    description: "This act granted U.S. citizenship to all Native Americans, recognizing their rights as citizens while respecting tribal sovereignty.",
    category: 'indigenous_rights'
  },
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
    day: 7,
    year: 1965,
    title: "Griswold v. Connecticut",
    description: "The Supreme Court recognized the right to marital privacy regarding contraception, establishing broader privacy rights.",
    category: 'reproductive_rights'
  },
  {
    month: 6,
    day: 10,
    year: 1963,
    title: "Equal Pay Act",
    description: "This act required equal pay for equal work regardless of gender, advancing economic equality for women.",
    category: 'womens_rights'
  },
  {
    month: 6,
    day: 12,
    year: 1967,
    title: "Loving v. Virginia",
    description: "The Supreme Court struck down interracial marriage bans nationwide, affirming the right to marry across racial lines.",
    category: 'civil_rights'
  },
  {
    month: 6,
    day: 12,
    year: 1776,
    title: "Virginia Declaration of Rights",
    description: "Virginia's Declaration of Rights was adopted, serving as a blueprint for individual rights later enshrined in the U.S. Bill of Rights.",
    category: 'founding'
  },
  {
    month: 6,
    day: 13,
    year: 1966,
    title: "Miranda v. Arizona",
    description: "The Supreme Court established 'Miranda rights,' requiring police to inform suspects of their constitutional rights during arrest.",
    category: 'criminal_justice'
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
    day: 15,
    year: 2020,
    title: "Bostock v. Clayton County",
    description: "The Supreme Court ruled that Title VII protects LGBTQ+ people from workplace discrimination, expanding civil rights protections.",
    category: 'lgbtq_rights'
  },
  {
    month: 6,
    day: 17,
    year: 2021,
    title: "Juneteenth Becomes Federal Holiday",
    description: "Juneteenth was established as a federal holiday, recognizing the end of slavery and celebrating African American freedom.",
    category: 'civil_rights'
  },
  {
    month: 6,
    day: 21,
    year: 1788,
    title: "U.S. Constitution Ratified",
    description: "New Hampshire became the ninth state to ratify the Constitution, making it the supreme law of the land.",
    category: 'founding'
  },
  {
    month: 6,
    day: 23,
    year: 1972,
    title: "Title IX Enacted",
    description: "Title IX was enacted, prohibiting sex-based discrimination in education and opening doors for women in sports and academics.",
    category: 'womens_rights'
  },
  {
    month: 6,
    day: 25,
    year: 1938,
    title: "Fair Labor Standards Act",
    description: "This act established minimum wage, overtime pay, and child labor protections, advancing workers' rights and dignity.",
    category: 'labor_rights'
  },
  {
    month: 6,
    day: 25,
    year: 1941,
    title: "Executive Order 8802",
    description: "This order banned discrimination in defense industries, opening wartime employment opportunities for African Americans.",
    category: 'civil_rights'
  },
  {
    month: 6,
    day: 26,
    year: 2003,
    title: "Lawrence v. Texas",
    description: "The Supreme Court struck down sodomy laws, expanding LGBTQ+ rights and privacy protections.",
    category: 'lgbtq_rights'
  },
  {
    month: 6,
    day: 26,
    year: 2015,
    title: "Obergefell v. Hodges",
    description: "The Supreme Court guaranteed marriage equality nationwide, allowing same-sex couples to marry in all 50 states.",
    category: 'lgbtq_rights'
  },
  {
    month: 6,
    day: 30,
    year: 2022,
    title: "Ketanji Brown Jackson Joins Supreme Court",
    description: "Ketanji Brown Jackson became the first Black woman Justice on the Supreme Court, breaking historical barriers in the judiciary.",
    category: 'representation'
  },
  
  // July
  {
    month: 7,
    day: 1,
    year: 1971,
    title: "26th Amendment Ratified",
    description: "The 26th Amendment lowered the voting age to 18, expanding suffrage to younger citizens during the Vietnam War era.",
    category: 'voting_rights'
  },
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
    category: 'founding'
  },
  {
    month: 7,
    day: 5,
    year: 1935,
    title: "National Labor Relations Act",
    description: "This act protected workers' rights to unionize and bargain collectively, strengthening labor democracy.",
    category: 'labor_rights'
  },
  {
    month: 7,
    day: 9,
    year: 1868,
    title: "14th Amendment Ratified",
    description: "The 14th Amendment was ratified, establishing equal protection under the law and birthright citizenship for all Americans.",
    category: 'constitutional'
  },
  {
    month: 7,
    day: 13,
    year: 1787,
    title: "Northwest Ordinance",
    description: "The Northwest Ordinance banned slavery in new U.S. territories, setting a precedent for freedom in westward expansion.",
    category: 'human_rights'
  },
  {
    month: 7,
    day: 19,
    year: 1848,
    title: "Seneca Falls Convention",
    description: "The Seneca Falls Convention issued the Declaration of Sentiments, launching the organized women's rights movement in America.",
    category: 'womens_rights'
  },
  {
    month: 7,
    day: 26,
    year: 1990,
    title: "Americans with Disabilities Act",
    description: "The Americans with Disabilities Act was signed, ensuring equal rights and access for people with disabilities.",
    category: 'disability_rights'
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
    day: 8,
    year: 2009,
    title: "Sonia Sotomayor Confirmed to Supreme Court",
    description: "Sonia Sotomayor became the first Latina on the Supreme Court, increasing representation of Hispanic Americans in the judiciary.",
    category: 'representation'
  },
  {
    month: 8,
    day: 14,
    year: 1935,
    title: "Social Security Act",
    description: "The Social Security Act established a social safety net for retirees and the unemployed, advancing economic security for all Americans.",
    category: 'labor_rights'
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
    day: 4,
    year: 2003,
    title: "Prison Rape Elimination Act",
    description: "This act set standards to prevent sexual violence in prisons, advancing prisoner rights and human dignity.",
    category: 'criminal_justice'
  },
  {
    month: 9,
    day: 9,
    year: 1957,
    title: "Civil Rights Act of 1957",
    description: "This act strengthened federal enforcement of voting rights, marking the first civil rights legislation since Reconstruction.",
    category: 'civil_rights'
  },
  {
    month: 9,
    day: 13,
    year: 1994,
    title: "Violence Against Women Act",
    description: "This act funded programs to combat domestic violence and sexual assault, advancing safety and gender justice.",
    category: 'womens_rights'
  },
  {
    month: 9,
    day: 17,
    year: 1787,
    title: "Constitution Signed",
    description: "The U.S. Constitution was signed in Philadelphia, creating the framework for American democracy with checks and balances.",
    category: 'founding'
  },
  {
    month: 9,
    day: 18,
    year: 2023,
    title: "Illinois Ends Cash Bail",
    description: "Illinois became the first state to abolish cash bail statewide, reforming pretrial justice and reducing wealth-based incarceration.",
    category: 'criminal_justice'
  },
  {
    month: 9,
    day: 20,
    year: 2011,
    title: "Don't Ask Don't Tell Repealed",
    description: "The repeal of Don't Ask, Don't Tell allowed LGBTQ+ individuals to serve openly in the U.S. military.",
    category: 'lgbtq_rights'
  },
  {
    month: 9,
    day: 22,
    year: 1862,
    title: "Preliminary Emancipation Proclamation",
    description: "President Lincoln announced the preliminary Emancipation Proclamation, warning that enslaved people would be freed in rebel states.",
    category: 'civil_rights'
  },
  {
    month: 9,
    day: 24,
    year: 1789,
    title: "Judiciary Act Creates Federal Court System",
    description: "The Judiciary Act established the federal court system, laying the foundation for an independent judiciary to uphold civil liberties.",
    category: 'constitutional'
  },
  {
    month: 9,
    day: 25,
    year: 1981,
    title: "Sandra Day O'Connor Joins Supreme Court",
    description: "Sandra Day O'Connor became the first woman on the Supreme Court, breaking the gender barrier on the nation's highest court.",
    category: 'representation'
  },
  {
    month: 9,
    day: 26,
    year: 1973,
    title: "Rehabilitation Act Section 504",
    description: "Section 504 of the Rehabilitation Act became the first major federal law protecting disability rights in America.",
    category: 'disability_rights'
  },
  
  // October
  {
    month: 10,
    day: 3,
    year: 1965,
    title: "Immigration and Nationality Act of 1965",
    description: "This act ended racist national-origins quotas for immigration, opening America's doors to diverse peoples from around the world.",
    category: 'human_rights'
  },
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
  {
    month: 10,
    day: 29,
    year: 2002,
    title: "Help America Vote Act",
    description: "This act modernized voting systems and improved accessibility, strengthening electoral democracy.",
    category: 'voting_rights'
  },
  {
    month: 10,
    day: 31,
    year: 1978,
    title: "Pregnancy Discrimination Act",
    description: "This act prohibited workplace discrimination against pregnant women, advancing gender equality in employment.",
    category: 'womens_rights'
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
    day: 6,
    year: 2018,
    title: "Florida Restores Voting Rights",
    description: "Florida voters approved Amendment 4, restoring voting rights to millions of citizens with past felony convictions.",
    category: 'voting_rights'
  },
  {
    month: 11,
    day: 7,
    year: 2023,
    title: "Ohio Enshrines Reproductive Rights",
    description: "Ohio voters enshrined reproductive rights in the state constitution, protecting abortion access through democratic process.",
    category: 'reproductive_rights'
  },
  {
    month: 11,
    day: 8,
    year: 2016,
    title: "Maine Adopts Ranked-Choice Voting",
    description: "Maine became the first state to use ranked-choice voting statewide, pioneering electoral innovation.",
    category: 'democratic_reform'
  },
  {
    month: 11,
    day: 15,
    year: 1777,
    title: "Articles of Confederation",
    description: "The Articles of Confederation were sent to states, creating the first national framework for the United States.",
    category: 'founding'
  },
  {
    month: 11,
    day: 16,
    year: 1993,
    title: "Religious Freedom Restoration Act",
    description: "This act strengthened protections for religious exercise, safeguarding First Amendment liberties.",
    category: 'constitutional'
  },
  {
    month: 11,
    day: 19,
    year: 1863,
    title: "Gettysburg Address",
    description: "President Lincoln delivered the Gettysburg Address, redefining the Civil War as a struggle for democracy and equality.",
    category: 'constitutional'
  },
  {
    month: 11,
    day: 21,
    year: 1922,
    title: "Rebecca Latimer Felton First Woman Senator",
    description: "Rebecca Latimer Felton became the first woman to serve in the U.S. Senate, breaking ground for women in federal office.",
    category: 'representation'
  },
  {
    month: 11,
    day: 29,
    year: 1975,
    title: "Education for All Handicapped Children Act",
    description: "This act guaranteed public education for children with disabilities, advancing educational equity and inclusion.",
    category: 'disability_rights'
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
    category: 'human_rights'
  },
  {
    month: 12,
    day: 13,
    year: 2022,
    title: "Respect for Marriage Act",
    description: "This act codified federal protections for same-sex and interracial marriages, securing marriage equality in law.",
    category: 'lgbtq_rights'
  },
  {
    month: 12,
    day: 15,
    year: 1791,
    title: "Bill of Rights Ratified",
    description: "The Bill of Rights was ratified, guaranteeing fundamental freedoms including speech, religion, press, and assembly.",
    category: 'constitutional'
  },
  {
    month: 12,
    day: 15,
    year: 1967,
    title: "Age Discrimination in Employment Act",
    description: "This act banned workplace discrimination against older workers, expanding civil rights protections by age.",
    category: 'civil_rights'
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