'use server';

import { analyzeVoice, type VoiceDiagnosticOutput } from '@/ai/flows/voice-diagnostic-analysis';
import { getUniversalGuideResponse, type UniversalGuideInput, type UniversalGuideOutput } from '@/ai/flows/universal-guide';


// A tiny, silent WAV file encoded as a data URI.
const DUMMY_AUDIO_URI = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAAABkYXRhAAAAAA==';

export async function getVoiceAnalysis(): Promise<VoiceDiagnosticOutput> {
  try {
    // In a real application, you would pass the user's recorded audio URI here.
    const result = await analyzeVoice({ audioDataUri: DUMMY_AUDIO_URI });
    return result;
  } catch (error) {
    console.error("Error in voice analysis flow:", error);
    throw new Error('Failed to analyze voice. Please try again.');
  }
}

export async function getUniversalGuideResponseAction(input: UniversalGuideInput): Promise<UniversalGuideOutput> {
    try {
        const result = await getUniversalGuideResponse(input);
        return result;
    } catch (error) {
        console.error("Error in universal guide flow:", error);
        throw new Error('Failed to get response from the guide. Please try again.');
    }
}
