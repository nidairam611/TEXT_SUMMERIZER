const fs = require('fs');
const path = require('path');
const mammoth = require('mammoth');
const pdfParse = require('pdf-parse');

// ✅ Set correct summary length: Low = longest, High = shortest
function getSummaryLength(level) {
  switch (level.toLowerCase()) {
    case 'low': return 350;    // Long summary
    case 'medium': return 200; // Medium summary
    case 'high': return 100;   // Short summary
    default: return 200;
  }
}

// ✅ Extracts limited number of sentences based on level
function summarizeText(text, level) {
  const maxLength = getSummaryLength(level);
  const sentences = text.match(/[^\.!\?]+[\.!\?]+/g) || [text]; // basic sentence split
  const approxSentenceLength = 12; // average word count per sentence
  const sentenceLimit = Math.ceil(maxLength / approxSentenceLength);
  return sentences.slice(0, sentenceLimit).join(' ');
}

// ✅ Main summarization logic for each file type
async function summarize(filePath, level) {
  const ext = path.extname(filePath).toLowerCase();

  if (ext === '.txt') {
    const text = fs.readFileSync(filePath, 'utf8');
    return summarizeText(text, level);

  } else if (ext === '.pdf') {
    const buffer = fs.readFileSync(filePath);
    const data = await pdfParse(buffer);
    return summarizeText(data.text, level);

  } else if (ext === '.docx') {
    const result = await mammoth.extractRawText({ path: filePath });
    return summarizeText(result.value, level);

  } else {
    throw new Error('Unsupported file type: ' + ext);
  }
}

module.exports = summarize;
