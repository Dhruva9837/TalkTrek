/**
 * Utility to play AI-generated speech via the backend TTS endpoint.
 */

export async function playTTS(text: string, voice: 'alloy' | 'echo' | 'fable' | 'onyx' | 'nova' | 'shimmer' = 'nova') {
  try {
    const response = await fetch("http://localhost:5000/api/ai/tts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text, voice }),
    });

    if (!response.ok) throw new Error("TTS request failed");

    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    const audio = new Audio(url);
    
    await audio.play();
    
    // Cleanup URL after playing
    audio.onended = () => URL.revokeObjectURL(url);
  } catch (error) {
    console.error("Audio Playback Error:", error);
  }
}
