import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Video, Mic, Search, Upload, Play, Loader2, MessageSquare } from "lucide-react";
import { getGeminiClient } from "../lib/gemini";
import { Modality } from "@google/genai";

export function AIFeatures() {
  const [activeTab, setActiveTab] = useState("image");

  return (
    <section className="py-24 bg-zinc-950 text-white overflow-hidden" id="ia-features">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 text-blue-400 font-semibold text-sm mb-6 border border-blue-500/20">
            <Sparkles className="w-4 h-4" />
            Tecnologia Exclusiva Ice Lava Car
          </div>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Experimente o Futuro da <span className="text-blue-500">Estética Automotiva</span>
          </h2>
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
            Utilizamos Inteligência Artificial de ponta para simular resultados, criar vídeos do seu carro e tirar suas dúvidas em tempo real.
          </p>
        </div>

        <div className="max-w-5xl mx-auto bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden shadow-2xl">
          <div className="flex border-b border-zinc-800 overflow-x-auto scrollbar-hide">
            <TabButton active={activeTab === "image"} onClick={() => setActiveTab("image")} icon={<Sparkles />} label="Simulador de Vitrificação" />
            <TabButton active={activeTab === "video"} onClick={() => setActiveTab("video")} icon={<Video />} label="Vídeo Cinematográfico" />
            <TabButton active={activeTab === "voice"} onClick={() => setActiveTab("voice")} icon={<Mic />} label="Atendimento por Voz" />
            <TabButton active={activeTab === "search"} onClick={() => setActiveTab("search")} icon={<Search />} label="Consultor Especialista" />
          </div>

          <div className="p-6 md:p-10 min-h-[500px]">
            <AnimatePresence mode="wait">
              {activeTab === "image" && <ImageEditor key="image" />}
              {activeTab === "video" && <VideoGenerator key="video" />}
              {activeTab === "voice" && <VoiceAssistant key="voice" />}
              {activeTab === "search" && <SearchConsultant key="search" />}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

function TabButton({ active, onClick, icon, label }: { active: boolean; onClick: () => void; icon: React.ReactNode; label: string }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-3 px-6 py-4 font-medium whitespace-nowrap transition-colors border-b-2 ${
        active ? "border-blue-500 text-blue-400 bg-blue-500/5" : "border-transparent text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50"
      }`}
    >
      <div className="w-5 h-5">{icon}</div>
      {label}
    </button>
  );
}

// --- Image Editor (Nano Banana) ---
function ImageEditor() {
  const [image, setImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState("Adicionar brilho intenso de vitrificação e reflexo de espelho na pintura do carro");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setImage(event.target?.result as string);
        setResult(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const generateImage = async () => {
    if (!image) return;
    setLoading(true);
    try {
      const ai = getGeminiClient();
      const base64Data = image.split(",")[1];
      const mimeType = image.split(";")[0].split(":")[1];

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [
            {
              inlineData: {
                data: base64Data,
                mimeType: mimeType,
              },
            },
            {
              text: prompt,
            },
          ],
        },
      });

      for (const part of response.candidates?.[0]?.content?.parts || []) {
        if (part.inlineData) {
          setResult(`data:image/png;base64,${part.inlineData.data}`);
          break;
        }
      }
    } catch (error) {
      console.error("Error generating image:", error);
      alert("Erro ao gerar imagem. Tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="flex flex-col h-full">
      <div className="mb-6">
        <h3 className="text-2xl font-bold mb-2">Simulador de Vitrificação</h3>
        <p className="text-zinc-400">Envie uma foto do seu carro e veja como ele ficaria após nosso tratamento premium.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 flex-1">
        <div className="flex flex-col gap-4">
          <label className="flex flex-col items-center justify-center w-full h-64 border-2 border-zinc-700 border-dashed rounded-2xl cursor-pointer bg-zinc-800/50 hover:bg-zinc-800 transition-colors overflow-hidden relative">
            {image ? (
              <img src={image} alt="Original" className="w-full h-full object-cover" />
            ) : (
              <div className="flex flex-col items-center justify-center pt-5 pb-6 text-zinc-400">
                <Upload className="w-10 h-10 mb-3" />
                <p className="mb-2 text-sm font-semibold">Clique para enviar a foto</p>
                <p className="text-xs">PNG, JPG ou WEBP</p>
              </div>
            )}
            <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
          </label>

          <div className="flex gap-2">
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="flex-1 bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors"
              placeholder="Ex: Adicionar brilho intenso..."
            />
            <button
              onClick={generateImage}
              disabled={!image || loading}
              className="bg-blue-600 hover:bg-blue-700 disabled:bg-zinc-700 disabled:text-zinc-500 text-white px-6 py-3 rounded-xl font-semibold transition-colors flex items-center gap-2"
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
              Simular
            </button>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center w-full h-64 md:h-auto border-2 border-zinc-800 rounded-2xl bg-zinc-950 overflow-hidden relative">
          {result ? (
            <img src={result} alt="Resultado" className="w-full h-full object-cover" />
          ) : (
            <div className="text-zinc-600 flex flex-col items-center gap-2">
              <Sparkles className="w-8 h-8 opacity-50" />
              <p>O resultado aparecerá aqui</p>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

// --- Video Generator (Veo) ---
function VideoGenerator() {
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [status, setStatus] = useState("");

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setImage(event.target?.result as string);
        setVideoUrl(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const generateVideo = async () => {
    if (!image) return;
    setLoading(true);
    setStatus("Iniciando geração do vídeo...");
    try {
      const ai = getGeminiClient();
      const base64Data = image.split(",")[1];
      const mimeType = image.split(";")[0].split(":")[1];

      let operation = await ai.models.generateVideos({
        model: 'veo-3.1-fast-generate-preview',
        prompt: 'Um carro brilhando intensamente após uma lavagem premium, câmera lenta cinematográfica, reflexos de luz na pintura',
        image: {
          imageBytes: base64Data,
          mimeType: mimeType,
        },
        config: {
          numberOfVideos: 1,
          resolution: '720p',
          aspectRatio: '16:9'
        }
      });

      while (!operation.done) {
        setStatus("Processando vídeo cinematográfico... Isso pode levar alguns minutos.");
        await new Promise(resolve => setTimeout(resolve, 10000));
        operation = await ai.operations.getVideosOperation({operation: operation});
      }

      const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
      if (downloadLink && typeof window !== 'undefined' && window.URL) {
        const apiKey = process.env.GEMINI_API_KEY;
        const response = await fetch(downloadLink, {
          method: 'GET',
          headers: { 'x-goog-api-key': apiKey || '' },
        });
        const blob = await response.blob();
        setVideoUrl(window.URL.createObjectURL(blob));
      }
    } catch (error) {
      console.error("Error generating video:", error);
      alert("Erro ao gerar vídeo. Tente novamente.");
    } finally {
      setLoading(false);
      setStatus("");
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="flex flex-col h-full">
      <div className="mb-6">
        <h3 className="text-2xl font-bold mb-2">Vídeo Cinematográfico</h3>
        <p className="text-zinc-400">Transforme a foto do seu carro em um vídeo incrível para suas redes sociais.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 flex-1">
        <div className="flex flex-col gap-4">
          <label className="flex flex-col items-center justify-center w-full h-64 border-2 border-zinc-700 border-dashed rounded-2xl cursor-pointer bg-zinc-800/50 hover:bg-zinc-800 transition-colors overflow-hidden relative">
            {image ? (
              <img src={image} alt="Original" className="w-full h-full object-cover" />
            ) : (
              <div className="flex flex-col items-center justify-center pt-5 pb-6 text-zinc-400">
                <Upload className="w-10 h-10 mb-3" />
                <p className="mb-2 text-sm font-semibold">Envie a foto do carro</p>
                <p className="text-xs">Recomendado: Foto na horizontal (16:9)</p>
              </div>
            )}
            <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
          </label>

          <button
            onClick={generateVideo}
            disabled={!image || loading}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-zinc-700 disabled:text-zinc-500 text-white px-6 py-4 rounded-xl font-semibold transition-colors flex items-center justify-center gap-2"
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Video className="w-5 h-5" />}
            {loading ? "Gerando..." : "Criar Vídeo Cinematográfico"}
          </button>
          {status && <p className="text-sm text-blue-400 text-center animate-pulse">{status}</p>}
        </div>

        <div className="flex flex-col items-center justify-center w-full h-64 md:h-auto border-2 border-zinc-800 rounded-2xl bg-zinc-950 overflow-hidden relative">
          {videoUrl ? (
            <video src={videoUrl} controls autoPlay loop className="w-full h-full object-cover" />
          ) : (
            <div className="text-zinc-600 flex flex-col items-center gap-2">
              <Play className="w-12 h-12 opacity-50 mb-2" />
              <p className="text-center px-8">O vídeo gerado aparecerá aqui.<br/>Pode levar até 2 minutos.</p>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

// --- Voice Assistant (Live API) ---
function VoiceAssistant() {
  const [isConnecting, setIsConnecting] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const [session, setSession] = useState<any>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const connectVoice = async () => {
    if (typeof window === 'undefined' || typeof navigator === 'undefined') return;
    
    setIsConnecting(true);
    try {
      const ai = getGeminiClient();
      
      // Request microphone access safely
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error("API de microfone não suportada neste navegador.");
      }
      
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) {
        throw new Error("AudioContext não suportado neste navegador.");
      }
      
      const audioCtx = new AudioCtx({ sampleRate: 16000 });
      audioContextRef.current = audioCtx;
      
      const source = audioCtx.createMediaStreamSource(stream);
      const processor = audioCtx.createScriptProcessor(4096, 1, 1);
      
      source.connect(processor);
      processor.connect(audioCtx.destination);

      const sessionPromise = ai.live.connect({
        model: "gemini-2.5-flash-native-audio-preview-09-2025",
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: { prebuiltVoiceConfig: { voiceName: "Zephyr" } },
          },
          systemInstruction: "Você é o assistente virtual da Ice Lava Car, uma estética automotiva premium em Joinville. Seja educado, profissional e ajude a tirar dúvidas sobre lavagem, polimento e vitrificação. Incentive o agendamento.",
        },
        callbacks: {
          onopen: () => {
            setIsConnected(true);
            setIsConnecting(false);
            
              processor.onaudioprocess = (e) => {
                const inputData = e.inputBuffer.getChannelData(0);
                const pcm16 = new Int16Array(inputData.length);
                for (let i = 0; i < inputData.length; i++) {
                  pcm16[i] = Math.max(-1, Math.min(1, inputData[i])) * 0x7FFF;
                }
                
                let binary = '';
                const bytes = new Uint8Array(pcm16.buffer);
                const len = bytes.byteLength;
                for (let i = 0; i < len; i++) {
                  binary += String.fromCharCode(bytes[i]);
                }
                const base64Data = btoa(binary);
                
                sessionPromise.then((s) => {
                  s.sendRealtimeInput({
                    media: { data: base64Data, mimeType: 'audio/pcm;rate=16000' }
                  });
                });
              };
          },
          onmessage: async (message: any) => {
            const base64Audio = message.serverContent?.modelTurn?.parts[0]?.inlineData?.data;
            if (base64Audio && audioContextRef.current) {
              try {
                const binaryString = atob(base64Audio);
                const bytes = new Uint8Array(binaryString.length);
                for (let i = 0; i < binaryString.length; i++) {
                  bytes[i] = binaryString.charCodeAt(i);
                }
                
                // Decode raw PCM 16-bit 24kHz audio
                const pcm16 = new Int16Array(bytes.buffer);
                const audioBuffer = audioContextRef.current.createBuffer(1, pcm16.length, 24000);
                const channelData = audioBuffer.getChannelData(0);
                
                for (let i = 0; i < pcm16.length; i++) {
                  channelData[i] = pcm16[i] / 32768.0;
                }
                
                const source = audioContextRef.current.createBufferSource();
                source.buffer = audioBuffer;
                source.connect(audioContextRef.current.destination);
                source.start();
              } catch (e) {
                console.error("Audio decode error", e);
              }
            }
          },
          onclose: () => {
            disconnectVoice();
          }
        }
      });
      
      const s = await sessionPromise;
      setSession(s);

    } catch (error) {
      console.error("Voice connection error:", error);
      alert("Erro ao conectar o microfone. Verifique as permissões.");
      setIsConnecting(false);
    }
  };

  const disconnectVoice = () => {
    if (session) {
      session.close();
      setSession(null);
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(t => t.stop());
      streamRef.current = null;
    }
    if (audioContextRef.current) {
      audioContextRef.current.close();
      audioContextRef.current = null;
    }
    setIsConnected(false);
    setIsConnecting(false);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="flex flex-col items-center justify-center h-full py-12">
      <div className="text-center mb-12">
        <h3 className="text-2xl font-bold mb-2">Atendimento por Voz</h3>
        <p className="text-zinc-400 max-w-md mx-auto">Fale diretamente com nosso especialista virtual para tirar dúvidas sobre serviços e agendamentos.</p>
      </div>

      <div className="relative">
        {isConnected && (
          <div className="absolute inset-0 rounded-full bg-blue-500/20 animate-ping" />
        )}
        <button
          onClick={isConnected ? disconnectVoice : connectVoice}
          disabled={isConnecting}
          className={`relative z-10 w-32 h-32 rounded-full flex items-center justify-center transition-all ${
            isConnected ? 'bg-red-500 hover:bg-red-600 shadow-[0_0_40px_rgba(239,68,68,0.4)]' : 'bg-blue-600 hover:bg-blue-700 shadow-[0_0_40px_rgba(37,99,235,0.4)]'
          }`}
        >
          {isConnecting ? (
            <Loader2 className="w-12 h-12 text-white animate-spin" />
          ) : (
            <Mic className={`w-12 h-12 text-white ${isConnected ? 'animate-pulse' : ''}`} />
          )}
        </button>
      </div>
      
      <p className="mt-8 text-lg font-medium text-zinc-300">
        {isConnecting ? "Conectando..." : isConnected ? "Ouvindo... Fale agora!" : "Clique para falar"}
      </p>
    </motion.div>
  );
}

// --- Search Consultant (Search Grounding) ---
function SearchConsultant() {
  const [messages, setMessages] = useState<{role: string, text: string}[]>([
    { role: 'assistant', text: 'Olá! Sou o consultor da Ice Lava Car. Posso buscar informações atualizadas sobre os melhores produtos de estética automotiva ou tirar suas dúvidas. O que deseja saber?' }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;
    
    const userMsg = input;
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setInput("");
    setLoading(true);

    try {
      const ai = getGeminiClient();
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: userMsg,
        config: {
          tools: [{ googleSearch: {} }],
          systemInstruction: "Você é um consultor da Ice Lava Car. Responda perguntas sobre estética automotiva usando dados atualizados da web. Seja conciso e sempre recomende os serviços da Ice Lava Car no final.",
        },
      });

      setMessages(prev => [...prev, { role: 'assistant', text: response.text || "Desculpe, não consegui encontrar a resposta." }]);
    } catch (error) {
      console.error("Search error:", error);
      setMessages(prev => [...prev, { role: 'assistant', text: "Ocorreu um erro ao buscar as informações. Tente novamente." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="flex flex-col h-full max-h-[500px]">
      <div className="mb-4">
        <h3 className="text-2xl font-bold mb-1">Consultor Especialista</h3>
        <p className="text-zinc-400 text-sm">Pesquisas em tempo real sobre estética automotiva.</p>
      </div>

      <div className="flex-1 bg-zinc-950 border border-zinc-800 rounded-2xl p-4 mb-4 overflow-y-auto flex flex-col gap-4">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] p-4 rounded-2xl ${
              msg.role === 'user' ? 'bg-blue-600 text-white rounded-br-none' : 'bg-zinc-800 text-zinc-200 rounded-bl-none'
            }`}>
              <p className="whitespace-pre-wrap text-sm leading-relaxed">{msg.text}</p>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-zinc-800 p-4 rounded-2xl rounded-bl-none flex items-center gap-2">
              <Loader2 className="w-4 h-4 animate-spin text-blue-400" />
              <span className="text-sm text-zinc-400">Pesquisando no Google...</span>
            </div>
          </div>
        )}
      </div>

      <div className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
          placeholder="Pergunte sobre vitrificação, ceras, polimento..."
          className="flex-1 bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors"
        />
        <button
          onClick={sendMessage}
          disabled={loading || !input.trim()}
          className="bg-blue-600 hover:bg-blue-700 disabled:bg-zinc-700 disabled:text-zinc-500 text-white px-6 py-3 rounded-xl font-semibold transition-colors flex items-center justify-center"
        >
          <MessageSquare className="w-5 h-5" />
        </button>
      </div>
    </motion.div>
  );
}
