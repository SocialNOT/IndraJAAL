'use server';

import { analyzeVoice, type VoiceDiagnosticOutput } from '@/ai/flows/voice-diagnostic-analysis';
import { getUniversalGuideResponse, type UniversalGuideInput, type UniversalGuideOutput } from '@/ai/flows/universal-guide';
import { getAyurvedaGuideResponse, type AyurvedaGuideInput, type AyurvedaGuideOutput } from '@/ai/flows/ayurveda-guide';
import { getJnanaGuideResponse, type JnanaGuideInput, type JnanaGuideOutput } from '@/ai/flows/jnana-guide';
import { getMantraGuideResponse, type MantraGuideInput, type MantraGuideOutput } from '@/ai/flows/mantra-guide';
import { getVijnanaGuideResponse, type VijnanaGuideInput, type VijnanaGuideOutput } from '@/ai/flows/vijnana-guide';
import { getVrittiGuideResponse, type VrittiGuideInput, type VrittiGuideOutput } from '@/ai/flows/vritti-guide';
import { researchIksTopic, type IksResearchInput, type IksResearchOutput } from '@/ai/flows/iks-research-assistant';
import { generateBookSummary, type BookSummaryInput, type BookSummaryOutput } from '@/ai/flows/book-summary-generation';
import { translateText } from '@/ai/flows/translate-text';
import { z } from 'zod';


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

export async function getAyurvedaGuideResponseAction(input: AyurvedaGuideInput): Promise<AyurvedaGuideOutput> {
    try {
        const result = await getAyurvedaGuideResponse(input);
        return result;
    } catch (error) {
        console.error("Error in ayurveda guide flow:", error);
        throw new Error('Failed to get response from the guide. Please try again.');
    }
}

export async function getJnanaGuideResponseAction(input: JnanaGuideInput): Promise<JnanaGuideOutput> {
    try {
        const result = await getJnanaGuideResponse(input);
        return result;
    } catch (error) {
        console.error("Error in jnana guide flow:", error);
        throw new Error('Failed to get response from the guide. Please try again.');
    }
}

export async function getMantraGuideResponseAction(input: MantraGuideInput): Promise<MantraGuideOutput> {
    try {
        const result = await getMantraGuideResponse(input);
        return result;
    } catch (error) {
        console.error("Error in mantra guide flow:", error);
        throw new Error('Failed to get response from the guide. Please try again.');
    }
}

export async function getVijnanaGuideResponseAction(input: VijnanaGuideInput): Promise<VijnanaGuideOutput> {
    try {
        const result = await getVijnanaGuideResponse(input);
        return result;
    } catch (error) {
        console.error("Error in vijnana guide flow:", error);
        throw new Error('Failed to get response from the guide. Please try again.');
    }
}

export async function getVrittiGuideResponseAction(input: VrittiGuideInput): Promise<VrittiGuideOutput> {
    try {
        const result = await getVrittiGuideResponse(input);
        return result;
    } catch (error) {
        console.error("Error in vritti guide flow:", error);
        throw new Error('Failed to get response from the guide. Please try again.');
    }
}

export async function researchIksTopicAction(input: IksResearchInput): Promise<IksResearchOutput> {
    try {
        const result = await researchIksTopic(input);
        return result;
    } catch (error) {
        console.error("Error in IKS research flow:", error);
        throw new Error('Failed to perform research. Please try again.');
    }
}

export async function generateBookSummaryAction(input: BookSummaryInput): Promise<BookSummaryOutput> {
    try {
        const result = await generateBookSummary(input);
        return result;
    } catch (error) {
        console.error("Error in book summary generation flow:", error);
        throw new Error('Failed to generate book summary. Please try again.');
    }
}


export const TranslateTextInputSchema = z.object({
  textToTranslate: z.string().describe('The text content to be translated.'),
  targetLanguage: z.string().describe('The target language for translation (e.g., "Hindi", "Bengali", "Tamil").'),
});
export type TranslateTextInput = z.infer<typeof TranslateTextInputSchema>;

export const TranslateTextOutputSchema = z.object({
  translatedText: z.string().describe('The translated text.'),
});
export type TranslateTextOutput = z.infer<typeof TranslateTextOutputSchema>;


export async function translateTextAction(input: TranslateTextInput): Promise<TranslateTextOutput> {
    try {
        const result = await translateText(input);
        return result;
    } catch (error) {
        console.error("Error in translation flow:", error);
        throw new Error('Failed to translate text. Please try again.');
    }
}