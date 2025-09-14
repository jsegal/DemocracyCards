import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, AlertTriangle, Download, Eye } from "lucide-react";
import Tesseract from 'tesseract.js';
import { diff_match_patch } from 'diff-match-patch';
// @ts-ignore - string-similarity doesn't have types
import { compareTwoStrings } from 'string-similarity';

// Current CSV data (the potentially incorrect one)
const currentCSVData = [
  "Engage in deep listening with people who hold different political views than your own. Find common ground and share concerns.",
  "Vote in all elections - local, state, and federal. Make your voice heard in the decisions that affect your community.",
  "Host a Democracy Movie Night. Use films to educate and inspire action through stories of social change.",
  "Create a Care Package for local frontliners or essential workers.", // This is the known error - should be about protest signs
  "Post Democracy Stickers on public bulletin boards or community spaces to inspire action and participation.",
  "Call your elected representatives to voice your opinion on issues you care about. This is democracy in action!",
  "Start a social media campaign for an issue you are passionate about. Share information and inspire others to act.",
  "Volunteer for causes that align with your values. Look for nonprofits doing work that matters to you.",
  "Bring a snack to a local political meeting to make people feel welcome.",
  "Create and distribute flyers about voting, local issues, or how to get involved in your community.",
  "Stand up for someone who is being mistreated or discriminated against. Practice Active Bystander Intervention.",
  "Meet your neighbors, introduce yourself, and discuss community issues. Build the relationships that strengthen democracy.",
  "Support local businesses owned by members of marginalized communities. Economic democracy is also important!",
  "Attend a public meeting like a school board, city council, or town hall. Practice being civically engaged.",
  "Write or email your elected representatives about policies and laws you think need to change.",
  "Research and share fact-based information about important issues on your social media platforms.",
  "Register family, friends, and acquaintances to vote. Help expand democracy by expanding participation.",
  "Join or create a discussion group focused on civic issues, current events, or community problem-solving.",
  "Practice your right to peaceful protest by organizing or joining a march, demonstration, or rally.",
  "Support nonprofit organizations working on causes you care about through donations or volunteer time.",
  "Create art that expresses your hopes for justice, equity, democracy, or social change.",
  "Join a mutual aid group to help community members meet their basic needs while building stronger connections.",
  "Host a voter education event. Invite candidates to speak or hold a forum on local issues.",
  "Advocate for increased accessibility in your community. Work to remove barriers that prevent participation.",
  "Use your consumer power. Support companies that align with your values and boycott those that don't.",
  "Become a poll worker or volunteer for voter registration drives to help ensure fair and accessible elections.",
  "Share your skills with community organizations. Offer pro bono work to groups creating positive change.",
  "Engage in direct action on issues that matter to you. Sometimes change requires stepping outside your comfort zone.",
  "Start or join a community garden. Grow food together and build connections while caring for the environment.",
  "Practice effective dialogue by listening more than you speak and seeking to understand different perspectives.",
  "Create a democracy toolkit. Compile resources for civic engagement and share them with friends and family.",
  "Attend a training on media literacy. Learn how to evaluate sources and identify misinformation.",
  "Host community meals or potlucks. Build trust, share stories, and talk about local issues. Make new friends & create activities together.",
  "Organize neighborhood cleanups. Connect civic pride with civic engagement. These are our communities!",
  "Create care packages for vulnerable neighbors. Add information about local resources and voting. Share some compassion.",
  "Start a kindness campaign. Share notes, postcards, or small gifts with positive messages where people will find them and smile.",
  "Form a book or film club. Discuss titles on civil rights, democracy, or social change. Lead a discussion afterwards.",
  "Offer skill-sharing workshops. Teach digital safety, organizing tools, storytelling or something fun like cooking.",
  "Build interfaith or intercultural circles. Strengthen our bonds across differences. It's all about love!",
  "Hold listening sessions. Invite neighbors to share what they care about, focus on and brainstorm solutions to some of your mutual concerns.",
  "Organize letters or postcards of love and hope. Send them to activists or people living in communities under attack.",
  "Create pop-up libraries or info tables. Stock them with civic resources and democracy-focused reading, as well as other books people could enjoy.",
  "Celebrate cultural and historic holidays tied to justice and freedom. Use them to spark reflection and action.",
  "Host a Democracy Game Night with neighbors, work, or college friends. Play trivia or create board games around history, rights, and civic heroes to make learning fun.",
  "Make art together. Create banners, puppets, or theater for joyful protest activities.",
  "Start a neighborhood mutual aid group. Share rides, groceries, tools, childcare, or information.",
  "Support local independent media. Share their work, donate, subscribe, or write stories about their stories to help keep truth alive.",
  "Launch a Postcard Positivity Drive. Design and mail colorful postcards with messages of encouragement, reminders to vote, or invitations to local events.",
  "Organize candlelight vigils. Honor those harmed by injustice and keep attention on urgent issues.",
  "Create a community art project. Invite neighbors to paint a mural, write poetry, or collaborate on something beautiful together.",
  "Partner with local schools. Help students practice civic engagement through art contests, debate, or public service projects.",
  "Start a Community Music Jam. Invite local musicians to play songs of freedom and hope in a park or public space. Use it to gather people and share information."
];

interface CardVerification {
  id: number;
  currentText: string;
  ocrText: string;
  finalText: string;
  verified: boolean;
  similarity: number;
  notes: string;
  timestamp?: string;
}

export default function VerifyCards() {
  const [verifications, setVerifications] = useState<CardVerification[]>([]);
  const [currentCard, setCurrentCard] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [showImageModal, setShowImageModal] = useState(false);

  // Initialize verification data
  useEffect(() => {
    const saved = localStorage.getItem('card-verifications');
    if (saved) {
      setVerifications(JSON.parse(saved));
    } else {
      // Initialize with current CSV data
      const initialData: CardVerification[] = [];
      for (let i = 1; i <= 52; i++) {
        initialData.push({
          id: i,
          currentText: currentCSVData[i - 1] || "",
          ocrText: "",
          finalText: currentCSVData[i - 1] || "",
          verified: false,
          similarity: 0,
          notes: ""
        });
      }
      setVerifications(initialData);
    }
  }, []);

  // Save to localStorage
  useEffect(() => {
    if (verifications.length > 0) {
      localStorage.setItem('card-verifications', JSON.stringify(verifications));
    }
  }, [verifications]);

  const runOCR = async (cardId: number) => {
    setIsProcessing(true);
    try {
      const imageUrl = `/cards/${cardId}.png`;
      
      const result = await Tesseract.recognize(imageUrl, 'eng', {
        logger: m => {
          if (m.status === 'recognizing text') {
            setProgress(m.progress * 100);
          }
        }
      });

      // Clean and normalize OCR text
      let ocrText = result.data.text
        .replace(/Democracy Wins!/g, '') // Remove title
        .replace(/Today's Action!/g, '') // Remove subtitle
        .replace(/\n+/g, ' ') // Replace line breaks with spaces
        .replace(/\s+/g, ' ') // Normalize whitespace
        .trim();

      // Remove stars and other decorative elements
      ocrText = ocrText.replace(/[★✭✩⭐]/g, '').trim();

      const verification = verifications.find(v => v.id === cardId);
      if (verification) {
        const similarity = compareTwoStrings(verification.currentText, ocrText);
        
        setVerifications(prev => prev.map(v => 
          v.id === cardId 
            ? { ...v, ocrText, similarity, finalText: ocrText }
            : v
        ));
      }
    } catch (error) {
      console.error('OCR Error:', error);
    } finally {
      setIsProcessing(false);
      setProgress(0);
    }
  };

  const updateFinalText = (cardId: number, text: string) => {
    setVerifications(prev => prev.map(v => 
      v.id === cardId ? { ...v, finalText: text } : v
    ));
  };

  const markVerified = (cardId: number, notes: string = "") => {
    setVerifications(prev => prev.map(v => 
      v.id === cardId 
        ? { ...v, verified: true, notes, timestamp: new Date().toISOString() }
        : v
    ));
  };

  const exportVerifiedCSV = () => {
    const verifiedCards = verifications.filter(v => v.verified);
    if (verifiedCards.length !== 52) {
      alert(`Only ${verifiedCards.length}/52 cards verified. Please verify all cards first.`);
      return;
    }

    const csvContent = "Card Number,Action Text\n" + 
      verifications.map(v => `${v.id},"${v.finalText.replace(/"/g, '""')}"`).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', 'democracy-cards-verified.csv');
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const exportAuditLog = () => {
    const auditData = {
      timestamp: new Date().toISOString(),
      totalCards: 52,
      verifiedCards: verifications.filter(v => v.verified).length,
      corrections: verifications.filter(v => v.currentText !== v.finalText),
      verifications: verifications
    };

    const jsonContent = JSON.stringify(auditData, null, 2);
    const blob = new Blob([jsonContent], { type: 'application/json;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', 'card-verification-audit.json');
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const getDiffHtml = (text1: string, text2: string) => {
    const dmp = new diff_match_patch();
    const diffs = dmp.diff_main(text1, text2);
    dmp.diff_cleanupSemantic(diffs);
    return dmp.diff_prettyHtml(diffs);
  };

  const currentVerification = verifications.find(v => v.id === currentCard);
  const verifiedCount = verifications.filter(v => v.verified).length;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-4">
      <div className="max-w-6xl mx-auto">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Card Verification System
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Systematically verify all 52 democracy action cards for accuracy
          </p>
          
          <div className="mt-4 flex gap-4 items-center">
            <div className="flex-1">
              <Progress value={(verifiedCount / 52) * 100} className="h-3" />
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                {verifiedCount}/52 cards verified ({Math.round((verifiedCount / 52) * 100)}%)
              </p>
            </div>
            
            <div className="flex gap-2">
              <Button 
                onClick={exportVerifiedCSV}
                disabled={verifiedCount !== 52}
                data-testid="button-export-csv"
              >
                <Download className="mr-2 h-4 w-4" />
                Export Verified CSV
              </Button>
              <Button 
                variant="outline"
                onClick={exportAuditLog}
                data-testid="button-export-audit"
              >
                Export Audit Log
              </Button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Card Selection */}
          <Card>
            <CardHeader>
              <CardTitle>Select Card to Verify</CardTitle>
              <CardDescription>
                Choose a card number (1-52) to verify its text content
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-13 gap-1 mb-4">
                {Array.from({length: 52}, (_, i) => i + 1).map(cardNum => {
                  const verification = verifications.find(v => v.id === cardNum);
                  return (
                    <Button
                      key={cardNum}
                      variant={currentCard === cardNum ? "default" : "outline"}
                      size="sm"
                      className={`aspect-square text-xs ${
                        verification?.verified ? 'bg-green-100 border-green-300' : ''
                      }`}
                      onClick={() => setCurrentCard(cardNum)}
                      data-testid={`button-card-${cardNum}`}
                    >
                      {cardNum}
                      {verification?.verified && (
                        <CheckCircle className="ml-1 h-3 w-3 text-green-600" />
                      )}
                    </Button>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Current Card Display */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                Card #{currentCard}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowImageModal(true)}
                  data-testid="button-view-image"
                >
                  <Eye className="h-4 w-4 mr-1" />
                  View Image
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <img 
                  src={`/cards/${currentCard}.png`} 
                  alt={`Card ${currentCard}`}
                  className="w-full max-w-xs mx-auto rounded-lg"
                />
                
                <Button 
                  onClick={() => runOCR(currentCard)}
                  disabled={isProcessing}
                  className="w-full"
                  data-testid="button-run-ocr"
                >
                  {isProcessing ? `Processing... ${Math.round(progress)}%` : 'Run OCR'}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Verification Details */}
        {currentVerification && (
          <Card className="mt-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                Verification for Card #{currentCard}
                {currentVerification.verified && (
                  <Badge variant="secondary">
                    <CheckCircle className="mr-1 h-3 w-3" />
                    Verified
                  </Badge>
                )}
                {currentVerification.currentText !== currentVerification.finalText && (
                  <Badge variant="destructive">
                    <AlertTriangle className="mr-1 h-3 w-3" />
                    Modified
                  </Badge>
                )}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Current CSV Text:</label>
                <div className="p-3 bg-gray-100 dark:bg-gray-800 rounded border">
                  {currentVerification.currentText}
                </div>
              </div>

              {currentVerification.ocrText && (
                <>
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      OCR Extracted Text: 
                      <Badge variant="outline" className="ml-2">
                        {Math.round(currentVerification.similarity * 100)}% match
                      </Badge>
                    </label>
                    <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded border">
                      {currentVerification.ocrText}
                    </div>
                  </div>

                  {currentVerification.currentText !== currentVerification.ocrText && (
                    <div>
                      <label className="block text-sm font-medium mb-2">Differences:</label>
                      <div 
                        className="p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded border text-sm"
                        dangerouslySetInnerHTML={{
                          __html: getDiffHtml(currentVerification.currentText, currentVerification.ocrText)
                        }}
                      />
                    </div>
                  )}
                </>
              )}

              <div>
                <label className="block text-sm font-medium mb-2">Final Verified Text:</label>
                <Textarea
                  value={currentVerification.finalText}
                  onChange={(e) => updateFinalText(currentCard, e.target.value)}
                  className="min-h-[100px]"
                  data-testid="textarea-final-text"
                />
              </div>

              <div className="flex gap-2">
                <Button
                  onClick={() => markVerified(currentCard)}
                  disabled={currentVerification.verified}
                  className="flex-1"
                  data-testid="button-mark-verified"
                >
                  {currentVerification.verified ? 'Already Verified' : 'Mark as Verified'}
                </Button>
                
                {currentCard < 52 && (
                  <Button
                    variant="outline"
                    onClick={() => setCurrentCard(currentCard + 1)}
                    data-testid="button-next-card"
                  >
                    Next Card →
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Image Modal */}
        {showImageModal && (
          <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
            <div className="bg-white dark:bg-gray-800 p-4 rounded-lg max-w-2xl max-h-[90vh] overflow-auto">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold">Card #{currentCard}</h3>
                <Button 
                  variant="outline" 
                  onClick={() => setShowImageModal(false)}
                  data-testid="button-close-modal"
                >
                  Close
                </Button>
              </div>
              <img 
                src={`/cards/${currentCard}.png`} 
                alt={`Card ${currentCard}`}
                className="w-full rounded-lg"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}