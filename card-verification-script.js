#!/usr/bin/env node

import { createWorker } from 'tesseract.js';
import fs from 'fs/promises';
import path from 'path';

// Current CSV data (potentially incorrect)
const currentCSVData = [
  "Engage in deep listening with people who hold different political views than your own. Find common ground and share concerns.",
  "Vote in all elections - local, state, and federal. Make your voice heard in the decisions that affect your community.",
  "Host a Democracy Movie Night. Use films to educate and inspire action through stories of social change.",
  "Create a Care Package for local frontliners or essential workers.", // Known error - should be about protest signs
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

class CardVerifier {
  constructor() {
    this.verifications = [];
    this.worker = null;
  }

  async initialize() {
    console.log('Initializing Tesseract worker...');
    this.worker = await createWorker('eng');
    console.log('Tesseract worker ready!');
  }

  async verifyCard(cardNumber) {
    const imagePath = path.join(process.cwd(), 'client/public/cards', `${cardNumber}.png`);
    
    console.log(`\n=== Verifying Card #${cardNumber} ===`);
    console.log(`Image: ${imagePath}`);
    
    try {
      // Check if image exists
      await fs.access(imagePath);
      
      // Run OCR
      console.log('Running OCR...');
      const { data: { text } } = await this.worker.recognize(imagePath);
      
      // Clean OCR text
      let ocrText = text
        .replace(/Democracy Wins!/g, '') // Remove title
        .replace(/Today's Action!/g, '') // Remove subtitle
        .replace(/\n+/g, ' ') // Replace line breaks with spaces
        .replace(/\s+/g, ' ') // Normalize whitespace
        .replace(/[★✭✩⭐]/g, '') // Remove stars
        .trim();
      
      const currentText = currentCSVData[cardNumber - 1] || "";
      
      // Calculate similarity (simple character-based comparison)
      const similarity = this.calculateSimilarity(currentText, ocrText);
      
      const verification = {
        id: cardNumber,
        currentText: currentText,
        ocrText: ocrText,
        finalText: ocrText, // Start with OCR text, can be modified
        verified: false,
        similarity: similarity,
        notes: "",
        hasError: similarity < 0.8, // Flag potential errors
        timestamp: new Date().toISOString()
      };
      
      this.verifications.push(verification);
      
      console.log(`Current CSV: "${currentText}"`);
      console.log(`OCR Text: "${ocrText}"`);
      console.log(`Similarity: ${Math.round(similarity * 100)}%`);
      
      if (verification.hasError) {
        console.log(`⚠️  POTENTIAL ERROR DETECTED - Similarity: ${Math.round(similarity * 100)}%`);
      } else {
        console.log(`✅ Text appears correct`);
      }
      
      return verification;
      
    } catch (error) {
      console.error(`Error verifying card ${cardNumber}:`, error.message);
      return null;
    }
  }

  calculateSimilarity(text1, text2) {
    // Simple similarity calculation based on common characters
    const normalize = (str) => str.toLowerCase().replace(/[^\w\s]/g, '').replace(/\s+/g, ' ').trim();
    
    const norm1 = normalize(text1);
    const norm2 = normalize(text2);
    
    if (norm1.length === 0 && norm2.length === 0) return 1;
    if (norm1.length === 0 || norm2.length === 0) return 0;
    
    const longer = norm1.length > norm2.length ? norm1 : norm2;
    const shorter = norm1.length > norm2.length ? norm2 : norm1;
    
    const editDistance = this.levenshteinDistance(longer, shorter);
    return (longer.length - editDistance) / longer.length;
  }

  levenshteinDistance(str1, str2) {
    const matrix = [];
    
    for (let i = 0; i <= str2.length; i++) {
      matrix[i] = [i];
    }
    
    for (let j = 0; j <= str1.length; j++) {
      matrix[0][j] = j;
    }
    
    for (let i = 1; i <= str2.length; i++) {
      for (let j = 1; j <= str1.length; j++) {
        if (str2.charAt(i - 1) === str1.charAt(j - 1)) {
          matrix[i][j] = matrix[i - 1][j - 1];
        } else {
          matrix[i][j] = Math.min(
            matrix[i - 1][j - 1] + 1, // substitution
            matrix[i][j - 1] + 1,     // insertion
            matrix[i - 1][j] + 1      // deletion
          );
        }
      }
    }
    
    return matrix[str2.length][str1.length];
  }

  async verifyAllCards() {
    console.log('Starting verification of all 52 cards...\n');
    
    for (let cardNumber = 1; cardNumber <= 52; cardNumber++) {
      await this.verifyCard(cardNumber);
      
      // Small delay to prevent overwhelming the system
      await new Promise(resolve => setTimeout(resolve, 100));
    }
    
    await this.generateReport();
  }

  async generateReport() {
    console.log('\n' + '='.repeat(60));
    console.log('VERIFICATION REPORT');
    console.log('='.repeat(60));
    
    const errors = this.verifications.filter(v => v.hasError);
    const verified = this.verifications.filter(v => v.verified);
    
    console.log(`Total cards: 52`);
    console.log(`Potential errors found: ${errors.length}`);
    console.log(`Verified cards: ${verified.length}`);
    
    if (errors.length > 0) {
      console.log('\nPOTENTIAL ERRORS:');
      console.log('-'.repeat(40));
      
      errors.forEach(error => {
        console.log(`\nCard #${error.id} (${Math.round(error.similarity * 100)}% similarity):`);
        console.log(`Current: "${error.currentText}"`);
        console.log(`OCR:     "${error.ocrText}"`);
      });
    }
    
    // Save verification data
    const auditData = {
      timestamp: new Date().toISOString(),
      totalCards: 52,
      errorsFound: errors.length,
      verifications: this.verifications
    };
    
    await fs.writeFile('card-verification-audit.json', JSON.stringify(auditData, null, 2));
    console.log('\n✅ Audit log saved to: card-verification-audit.json');
    
    // Generate corrected CSV if needed
    if (errors.length > 0) {
      await this.generateCorrectedCSV();
    }
  }

  async generateCorrectedCSV() {
    console.log('\nGenerating corrected CSV...');
    
    const csvLines = ['Card Number,Action Text'];
    
    this.verifications.forEach((verification, index) => {
      const cardNumber = index + 1;
      const text = verification.finalText || verification.currentText;
      csvLines.push(`${cardNumber},"${text.replace(/"/g, '""')}"`);
    });
    
    const csvContent = csvLines.join('\n');
    await fs.writeFile('democracy-cards-corrected.csv', csvContent);
    
    console.log('✅ Corrected CSV saved to: democracy-cards-corrected.csv');
  }

  async cleanup() {
    if (this.worker) {
      await this.worker.terminate();
    }
  }
}

async function main() {
  const verifier = new CardVerifier();
  
  try {
    await verifier.initialize();
    await verifier.verifyAllCards();
  } catch (error) {
    console.error('Verification failed:', error);
  } finally {
    await verifier.cleanup();
  }
}

main().catch(console.error);