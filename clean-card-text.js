#!/usr/bin/env node

import fs from 'fs/promises';

// Read the audit data
const auditData = JSON.parse(await fs.readFile('card-verification-audit.json', 'utf8'));

function cleanOCRText(ocrText) {
  return ocrText
    // Remove common OCR artifacts from the card design
    .replace(/DemeerRscy|Demeeraey|MDemochacy|DamecrEey|Democrey|Democracy|Whnsi®/g, '')
    .replace(/3 l|aps|hi\)|Rs|ie|ns|MoE|Wiis|ye|ON|\\ yi|Je|gy|b\)|Re|py|£8|SES|4\/8|4\/05|k ""|Bh §/g, '')
    .replace(/—|–|ore 7|pv|E|\+|%|Of course, obey local laws\.|x b\)|ro 5|ag:|i\)|JAE|Le!/g, '')
    .replace(/[®™]/g, '')
    .replace(/["""«»]/g, '"')
    .replace(/\s+/g, ' ')
    .replace(/^\s*[-+*]\s*/, '') // Remove leading bullet points
    .trim();
}

function extractActionText(ocrText) {
  // Split by common patterns and find the main action text
  const cleaned = cleanOCRText(ocrText);
  
  // Look for sentences that seem like complete actions
  const sentences = cleaned.split(/[.!]+/).filter(s => s.trim().length > 10);
  
  // Find the longest meaningful sentence as the main action
  let bestSentence = sentences.reduce((best, current) => {
    const trimmed = current.trim();
    return trimmed.length > best.length ? trimmed : best;
  }, '');
  
  // Additional cleanup
  bestSentence = bestSentence
    .replace(/^\W+/, '') // Remove leading non-word characters
    .replace(/\W+$/, '') // Remove trailing non-word characters
    .trim();
  
  // If still too short, concatenate top sentences
  if (bestSentence.length < 20 && sentences.length > 1) {
    bestSentence = sentences.slice(0, 2).join('. ').trim();
    bestSentence = cleanOCRText(bestSentence);
  }
  
  return bestSentence || cleaned;
}

// Clean all verifications
const cleanedVerifications = auditData.verifications.map(v => {
  const cleanedText = extractActionText(v.ocrText);
  
  return {
    ...v,
    cleanedText: cleanedText,
    finalText: cleanedText
  };
});

// Generate properly formatted CSV
const csvLines = ['Card Number,Action Text'];

cleanedVerifications.forEach((verification, index) => {
  const cardNumber = index + 1;
  const text = verification.cleanedText || verification.ocrText;
  csvLines.push(`${cardNumber},"${text.replace(/"/g, '""')}"`);
});

const csvContent = csvLines.join('\n');

// Save files
await fs.writeFile('democracy-cards-cleaned.csv', csvContent);
await fs.writeFile('cleaned-verification-audit.json', JSON.stringify({
  ...auditData,
  verifications: cleanedVerifications,
  cleaningTimestamp: new Date().toISOString()
}, null, 2));

console.log('✅ Cleaned CSV saved to: democracy-cards-cleaned.csv');
console.log('✅ Cleaned audit saved to: cleaned-verification-audit.json');

// Show sample of cleaned data
console.log('\n📋 Sample of cleaned card data:');
cleanedVerifications.slice(0, 10).forEach(v => {
  console.log(`Card #${v.id}: "${v.cleanedText}"`);
});