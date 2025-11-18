import { messaging, storage } from '@repo/chrome-extension-utils/utils';

// Listen for installation
chrome.runtime.onInstalled.addListener(() => {
  console.log('LinkedIn Profile Analyzer installed');
  storage.set({ analysisCount: 0 });
});

// Handle messages from content script
messaging.onMessage('analyze-profile', async (payload) => {
  const profileData = payload;

  // Analyze profile data
  const analysis = analyzeProfile(profileData);

  // Increment analysis count
  const { analysisCount = 0 } = await storage.get(['analysisCount']);
  await storage.set({
    analysisCount: analysisCount + 1,
    lastAnalysis: analysis,
  });

  return analysis;
});

interface ProfileData {
  headline?: string;
  about?: string;
  experience?: Array<{ title: string; company: string; duration: string }>;
  skills?: string[];
  connections?: number;
}

interface Analysis {
  score: number;
  strengths: string[];
  improvements: string[];
  keywords: string[];
  competitiveness: 'low' | 'medium' | 'high';
}

function analyzeProfile(data: ProfileData): Analysis {
  const strengths: string[] = [];
  const improvements: string[] = [];
  const keywords: string[] = [];
  let score = 50;

  // Analyze headline
  if (data.headline) {
    if (data.headline.length > 50) {
      strengths.push('Detailed headline that clearly communicates value');
      score += 10;
    } else {
      improvements.push('Expand your headline to better showcase your expertise');
    }

    // Extract keywords from headline
    const headlineWords = data.headline.toLowerCase().split(/\s+/);
    keywords.push(...headlineWords.filter(w => w.length > 4));
  } else {
    improvements.push('Add a compelling headline to stand out');
    score -= 10;
  }

  // Analyze about section
  if (data.about) {
    if (data.about.length > 200) {
      strengths.push('Comprehensive about section that tells your story');
      score += 15;
    } else if (data.about.length > 50) {
      improvements.push('Expand your about section to provide more context');
      score += 5;
    } else {
      improvements.push('Write a more detailed about section');
    }
  } else {
    improvements.push('Add an about section to introduce yourself');
    score -= 15;
  }

  // Analyze experience
  if (data.experience && data.experience.length > 0) {
    strengths.push(`${data.experience.length} work experience entries show career progression`);
    score += Math.min(data.experience.length * 5, 20);

    if (data.experience.length < 3) {
      improvements.push('Add more work experience entries to demonstrate your career journey');
    }
  } else {
    improvements.push('Add your work experience to build credibility');
    score -= 20;
  }

  // Analyze skills
  if (data.skills && data.skills.length > 0) {
    strengths.push(`${data.skills.length} skills listed demonstrate your capabilities`);
    score += Math.min(data.skills.length * 2, 15);

    if (data.skills.length < 10) {
      improvements.push('Add more relevant skills (aim for at least 10-15)');
    }

    keywords.push(...data.skills.map(s => s.toLowerCase()));
  } else {
    improvements.push('Add your top skills to improve profile visibility');
    score -= 10;
  }

  // Analyze connections
  if (data.connections) {
    if (data.connections >= 500) {
      strengths.push('Strong network with 500+ connections');
      score += 10;
    } else if (data.connections >= 100) {
      improvements.push('Continue growing your network (aim for 500+ connections)');
      score += 5;
    } else {
      improvements.push('Build your network by connecting with colleagues and industry professionals');
    }
  }

  // Determine competitiveness
  let competitiveness: 'low' | 'medium' | 'high' = 'low';
  if (score >= 80) {
    competitiveness = 'high';
  } else if (score >= 60) {
    competitiveness = 'medium';
  }

  // Ensure score is within bounds
  score = Math.max(0, Math.min(100, score));

  return {
    score,
    strengths,
    improvements,
    keywords: [...new Set(keywords)].slice(0, 10),
    competitiveness,
  };
}
