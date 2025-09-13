import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Download } from "lucide-react";

const csvData = `Card Number,Action Text
1,"Engage in deep listening with people who hold different political views than your own. Find common ground and share concerns."
2,"Vote in all elections - local, state, and federal. Make your voice heard in the decisions that affect your community."
3,"Host a Democracy Movie Night. Use films to educate and inspire action through stories of social change."
4,"Create a Care Package for local frontliners or essential workers."
5,"Post Democracy Stickers on public bulletin boards or community spaces to inspire action and participation."
6,"Call your elected representatives to voice your opinion on issues you care about. This is democracy in action!"
7,"Start a social media campaign for an issue you are passionate about. Share information and inspire others to act."
8,"Volunteer for causes that align with your values. Look for nonprofits doing work that matters to you."
9,"Bring a snack to a local political meeting to make people feel welcome."
10,"Create and distribute flyers about voting, local issues, or how to get involved in your community."
11,"Stand up for someone who is being mistreated or discriminated against. Practice Active Bystander Intervention."
12,"Meet your neighbors, introduce yourself, and discuss community issues. Build the relationships that strengthen democracy."
13,"Support local businesses owned by members of marginalized communities. Economic democracy is also important!"
14,"Attend a public meeting like a school board, city council, or town hall. Practice being civically engaged."
15,"Write or email your elected representatives about policies and laws you think need to change."
16,"Research and share fact-based information about important issues on your social media platforms."
17,"Register family, friends, and acquaintances to vote. Help expand democracy by expanding participation."
18,"Join or create a discussion group focused on civic issues, current events, or community problem-solving."
19,"Practice your right to peaceful protest by organizing or joining a march, demonstration, or rally."
20,"Support nonprofit organizations working on causes you care about through donations or volunteer time."
21,"Create art that expresses your hopes for justice, equity, democracy, or social change."
22,"Join a mutual aid group to help community members meet their basic needs while building stronger connections."
23,"Host a voter education event. Invite candidates to speak or hold a forum on local issues."
24,"Advocate for increased accessibility in your community. Work to remove barriers that prevent participation."
25,"Use your consumer power. Support companies that align with your values and boycott those that don't."
26,"Become a poll worker or volunteer for voter registration drives to help ensure fair and accessible elections."
27,"Share your skills with community organizations. Offer pro bono work to groups creating positive change."
28,"Engage in direct action on issues that matter to you. Sometimes change requires stepping outside your comfort zone."
29,"Start or join a community garden. Grow food together and build connections while caring for the environment."
30,"Practice effective dialogue by listening more than you speak and seeking to understand different perspectives."
31,"Create a democracy toolkit. Compile resources for civic engagement and share them with friends and family."
32,"Attend a training on media literacy. Learn how to evaluate sources and identify misinformation."
33,"Host community meals or potlucks. Build trust, share stories, and talk about local issues. Make new friends & create activities together."
34,"Organize neighborhood cleanups. Connect civic pride with civic engagement. These are our communities!"
35,"Create care packages for vulnerable neighbors. Add information about local resources and voting. Share some compassion."
36,"Start a kindness campaign. Share notes, postcards, or small gifts with positive messages where people will find them and smile."
37,"Form a book or film club. Discuss titles on civil rights, democracy, or social change. Lead a discussion afterwards."
38,"Offer skill-sharing workshops. Teach digital safety, organizing tools, storytelling or something fun like cooking."
39,"Build interfaith or intercultural circles. Strengthen our bonds across differences. It's all about love!"
40,"Hold listening sessions. Invite neighbors to share what they care about, focus on and brainstorm solutions to some of your mutual concerns."
41,"Organize letters or postcards of love and hope. Send them to activists or people living in communities under attack."
42,"Create pop-up libraries or info tables. Stock them with civic resources and democracy-focused reading, as well as other books people could enjoy."
43,"Celebrate cultural and historic holidays tied to justice and freedom. Use them to spark reflection and action."
44,"Host a Democracy Game Night with neighbors, work, or college friends. Play trivia or create board games around history, rights, and civic heroes to make learning fun."
45,"Make art together. Create banners, puppets, or theater for joyful protest activities."
46,"Start a neighborhood mutual aid group. Share rides, groceries, tools, childcare, or information."
47,"Support local independent media. Share their work, donate, subscribe, or write stories about their stories to help keep truth alive."
48,"Launch a Postcard Positivity Drive. Design and mail colorful postcards with messages of encouragement, reminders to vote, or invitations to local events."
49,"Organize candlelight vigils. Honor those harmed by injustice and keep attention on urgent issues."
50,"Create a community art project. Invite neighbors to paint a mural, write poetry, or collaborate on something beautiful together."
51,"Partner with local schools. Help students practice civic engagement through art contests, debate, or public service projects."
52,"Start a Community Music Jam. Invite local musicians to play songs of freedom and hope in a park or public space. Use it to gather people and share information."`;

function downloadCSV() {
  const blob = new Blob([csvData], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  
  if (link.download !== undefined) {
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', 'democracy-cards-inventory.csv');
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }
}

export default function DownloadCSV() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-red-50 dark:from-blue-950 dark:to-red-950 p-4">
      <div className="max-w-2xl mx-auto pt-8">
        <Card>
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-bold text-blue-600 dark:text-blue-400">
              Download Democracy Cards Data
            </CardTitle>
            <CardDescription className="text-lg">
              Complete inventory of all 52 democracy action cards
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="text-center">
              <Button 
                onClick={downloadCSV}
                size="lg"
                className="bg-blue-600 hover:bg-blue-700 text-white"
                data-testid="button-download-csv"
              >
                <Download className="mr-2 h-5 w-5" />
                Download CSV File
              </Button>
            </div>
            
            <div className="text-sm text-gray-600 dark:text-gray-400 space-y-2">
              <p className="font-semibold">What you'll get:</p>
              <ul className="list-disc list-inside space-y-1">
                <li>All 52 democracy action cards with numbers and full text</li>
                <li>CSV format compatible with Excel, Google Sheets, and other spreadsheet programs</li>
                <li>Complete action descriptions for easy searching and sorting</li>
              </ul>
            </div>

            <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
              <p className="text-sm text-blue-800 dark:text-blue-200">
                <strong>File name:</strong> democracy-cards-inventory.csv<br />
                <strong>Format:</strong> CSV (Comma Separated Values)<br />
                <strong>Size:</strong> ~5KB
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}