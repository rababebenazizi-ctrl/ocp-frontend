import { useState } from 'react';
import { User, Bot, ImageIcon, AlertCircle, Lightbulb, Wrench, Shield } from 'lucide-react';

interface ChatBubbleProps {
  role: 'user' | 'assistant';
  content: string;
  timestamp?: string;
  attachments?: Array<{ type: string; url: string; name: string }>;
}

interface ParsedResponse {
  Probleme?: string;
  Cause_probable?: string;
  Solution?: string[];
  Prevention?: string;
}

function tryParseJSON(text: string): any {
  if (!text) return null;

  try {
    let cleanText = text.trim();

    // Chercher un objet JSON dans le texte
    const startIndex = cleanText.indexOf('{');
    const lastIndex = cleanText.lastIndexOf('}');

    if (startIndex !== -1 && lastIndex !== -1 && startIndex < lastIndex) {
      cleanText = cleanText.substring(startIndex, lastIndex + 1);

      try {
        const parsed = JSON.parse(cleanText);
        if (parsed && typeof parsed === 'object') {
          return parsed;
        }
      } catch {
        // Si le parsing échoue, retourner null
      }
    }
  } catch (error) {
    console.log('Failed to parse JSON:', error);
  }
  return null;
}

function renderValue(value: any): string {
  if (typeof value === 'string') return value;
  if (typeof value === 'number') return String(value);
  if (typeof value === 'boolean') return String(value);
  if (value === null || value === undefined) return '';
  if (typeof value === 'object') {
    try {
      return JSON.stringify(value, null, 2);
    } catch {
      return String(value);
    }
  }
  return String(value);
}

function FormattedResponse({ data }: { data: any }) {
  if (!data || typeof data !== 'object') return null;

  const iconMap: { [key: string]: any } = {
    'Probleme': AlertCircle,
    'Problème': AlertCircle,
    'probleme': AlertCircle,
    'Symptome': AlertCircle,
    'Symptôme': AlertCircle,
    'Cause': Lightbulb,
    'Cause_probable': Lightbulb,
    'Causes': Lightbulb,
    'cause': Lightbulb,
    'Solution': Wrench,
    'Solutions': Wrench,
    'solution': Wrench,
    'Prevention': Shield,
    'Prévention': Shield,
    'prevention': Shield
  };

  const colorMap: { [key: string]: string } = {
    'Probleme': 'red',
    'Problème': 'red',
    'probleme': 'red',
    'Symptome': 'red',
    'Symptôme': 'red',
    'Cause': 'orange',
    'Cause_probable': 'orange',
    'Causes': 'orange',
    'cause': 'orange',
    'Solution': 'blue',
    'Solutions': 'blue',
    'solution': 'blue',
    'Prevention': 'green',
    'Prévention': 'green',
    'prevention': 'green'
  };

  return (
    <div className="space-y-4">
      {Object.entries(data).map(([key, value]) => {
        if (!value) return null;

        const Icon = iconMap[key] || Wrench;
        const color = colorMap[key] || 'blue';
        const colorClasses = {
          red: 'text-red-600',
          orange: 'text-orange-600',
          blue: 'text-green-600',
          green: 'text-green-600'
        };

        return (
          <div key={key} className="space-y-2">
            <div className={`flex items-center gap-2 ${colorClasses[color as keyof typeof colorClasses]}`}>
              <Icon className="w-5 h-5" />
              <h3 className="font-semibold text-base">{key}</h3>
            </div>
            {Array.isArray(value) ? (
              <ol className="space-y-2 pl-7">
                {value.map((item, index) => (
                  <li key={index} className="text-sm text-[#1A1F2C] flex gap-2">
                    <span className={`font-semibold ${colorClasses[color as keyof typeof colorClasses]} flex-shrink-0`}>{index + 1}.</span>
                    <span>{renderValue(item)}</span>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="text-sm text-[#1A1F2C] pl-7 whitespace-pre-wrap">{renderValue(value)}</p>
            )}
          </div>
        );
      })}
    </div>
  );
}

function FormattedText({ text }: { text: string }) {
  const lines = text.split('\n');
  const elements: JSX.Element[] = [];
  let currentList: string[] = [];
  let listType: 'numbered' | 'bullet' | null = null;

  const flushList = (index: number) => {
    if (currentList.length > 0) {
      if (listType === 'numbered') {
        elements.push(
          <ol key={`list-${index}`} className="space-y-2 ml-4">
            {currentList.map((item, i) => (
              <li key={i} className="text-sm text-[#1A1F2C] flex gap-2">
                <span className="font-semibold text-green-600 flex-shrink-0">{i + 1}.</span>
                <span>{item}</span>
              </li>
            ))}
          </ol>
        );
      } else {
        elements.push(
          <ul key={`list-${index}`} className="space-y-2 ml-4">
            {currentList.map((item, i) => (
              <li key={i} className="text-sm text-[#1A1F2C] flex gap-2">
                <span className="text-green-600 flex-shrink-0">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        );
      }
      currentList = [];
      listType = null;
    }
  };

  lines.forEach((line, index) => {
    line = line.trim();

    if (!line) {
      flushList(index);
      return;
    }

    // Détection des titres avec #### (h4)
    const h4Match = line.match(/^####\s+(.+)$/);
    if (h4Match) {
      flushList(index);
      const title = h4Match[1].trim();
      elements.push(
        <h4 key={`h4-${index}`} className="text-base font-bold text-[#1A1F2C] mt-4 mb-2 first:mt-0">
          {title}
        </h4>
      );
      return;
    }

    // Détection des titres avec ### (h3)
    const h3Match = line.match(/^###\s+(.+)$/);
    if (h3Match) {
      flushList(index);
      const title = h3Match[1].trim();
      elements.push(
        <h3 key={`h3-${index}`} className="text-lg font-bold text-[#1A1F2C] mt-5 mb-3 first:mt-0">
          {title}
        </h3>
      );
      return;
    }

    // Détection des titres avec ## (h2)
    const h2Match = line.match(/^##\s+(.+)$/);
    if (h2Match) {
      flushList(index);
      const title = h2Match[1].trim();
      elements.push(
        <h2 key={`h2-${index}`} className="text-xl font-bold text-[#1A1F2C] mt-6 mb-3 first:mt-0">
          {title}
        </h2>
      );
      return;
    }

    // Détection des titres numérotés avec ** (ex: "1. **Pourquoi est-ce grave ?**")
    const numberedBoldMatch = line.match(/^(\d+)\.\s*\*\*(.+?)\*\*$/);
    if (numberedBoldMatch) {
      flushList(index);
      const number = numberedBoldMatch[1];
      const title = numberedBoldMatch[2].trim();
      let icon = null;
      let colorClass = 'text-[#1A1F2C]';

      if (title.toLowerCase().includes('problème') || title.toLowerCase().includes('problem') || title.toLowerCase().includes('grave')) {
        icon = <AlertCircle className="w-5 h-5" />;
        colorClass = 'text-red-600';
      } else if (title.toLowerCase().includes('cause') || title.toLowerCase().includes('pourquoi')) {
        icon = <Lightbulb className="w-5 h-5" />;
        colorClass = 'text-orange-600';
      } else if (title.toLowerCase().includes('solution') || title.toLowerCase().includes('comment')) {
        icon = <Wrench className="w-5 h-5" />;
        colorClass = 'text-green-600';
      } else if (title.toLowerCase().includes('prévention') || title.toLowerCase().includes('prevention') || title.toLowerCase().includes('prévenir')) {
        icon = <Shield className="w-5 h-5" />;
        colorClass = 'text-green-600';
      }

      elements.push(
        <div key={`title-${index}`} className={`flex items-center gap-2 ${colorClass} mt-4 first:mt-0`}>
          <span className="font-bold text-lg mr-1">{number}.</span>
          {icon}
          <h3 className="font-semibold text-base">{title}</h3>
        </div>
      );
      return;
    }

    // Détection des titres avec ** seuls
    const boldMatch = line.match(/^\*\*(.+?)\*\*$/);
    if (boldMatch) {
      flushList(index);
      const title = boldMatch[1].trim();
      let icon = null;
      let colorClass = 'text-[#1A1F2C]';

      if (title.toLowerCase().includes('problème') || title.toLowerCase().includes('problem') || title.toLowerCase().includes('grave')) {
        icon = <AlertCircle className="w-5 h-5" />;
        colorClass = 'text-red-600';
      } else if (title.toLowerCase().includes('cause') || title.toLowerCase().includes('pourquoi')) {
        icon = <Lightbulb className="w-5 h-5" />;
        colorClass = 'text-orange-600';
      } else if (title.toLowerCase().includes('solution') || title.toLowerCase().includes('comment')) {
        icon = <Wrench className="w-5 h-5" />;
        colorClass = 'text-green-600';
      } else if (title.toLowerCase().includes('prévention') || title.toLowerCase().includes('prevention') || title.toLowerCase().includes('prévenir')) {
        icon = <Shield className="w-5 h-5" />;
        colorClass = 'text-green-600';
      }

      elements.push(
        <div key={`title-${index}`} className={`flex items-center gap-2 ${colorClass} mt-4 first:mt-0`}>
          {icon}
          <h3 className="font-semibold text-base">{title}</h3>
        </div>
      );
      return;
    }

    // Détection des listes à puces avec ** (ex: "- **Titre:** description")
    const bulletBoldMatch = line.match(/^[-•]\s*\*\*(.+?)\*\*:?\s*(.*)$/);
    if (bulletBoldMatch) {
      flushList(index);
      const boldPart = bulletBoldMatch[1].trim();
      const restPart = bulletBoldMatch[2].trim();

      // Choisir une couleur selon le mot-clé
      let labelColor = 'text-[#009639]'; // Bleu par défaut

      if (boldPart.toLowerCase().includes('mode') || boldPart.toLowerCase().includes('fonction')) {
        labelColor = 'text-[#009639]'; // Bleu
      } else if (boldPart.toLowerCase().includes('position') || boldPart.toLowerCase().includes('utilisation')) {
        labelColor = 'text-[#8B5CF6]'; // Violet
      } else if (boldPart.toLowerCase().includes('niveau') || boldPart.toLowerCase().includes('sonore') || boldPart.toLowerCase().includes('sound')) {
        labelColor = 'text-[#F59E0B]'; // Orange
      } else if (boldPart.toLowerCase().includes('boîtier') || boldPart.toLowerCase().includes('matériau') || boldPart.toLowerCase().includes('boitier')) {
        labelColor = 'text-[#10B981]'; // Vert
      } else if (boldPart.toLowerCase().includes('timbre') || boldPart.toLowerCase().includes('cloche')) {
        labelColor = 'text-[#EC4899]'; // Rose
      }

      elements.push(
        <div key={`bullet-bold-${index}`} className="flex gap-3 text-sm ml-4 my-2">
          <span className={`${labelColor} flex-shrink-0 mt-0.5 font-bold text-base`}>•</span>
          <div className="flex-1">
            <span className={`font-bold ${labelColor} text-[15px]`}>{boldPart}</span>
            {restPart && <span className="text-[#1A1F2C] ml-1.5">{restPart}</span>}
          </div>
        </div>
      );
      return;
    }

    // Détection des listes numérotées avec titre (ex: "1. Titre : description")
    const numberedTitleMatch = line.match(/^(\d+)\.\s*([^:]+)\s*:\s*(.+)$/);
    if (numberedTitleMatch && !numberedTitleMatch[2].includes('**')) {
      const number = numberedTitleMatch[1];
      const title = numberedTitleMatch[2].trim();
      const description = numberedTitleMatch[3].trim();

      flushList(index);

      elements.push(
        <div key={`numbered-item-${index}`} className="flex gap-3 text-sm mt-3">
          <span className="font-bold text-green-600 flex-shrink-0 text-base">{number}.</span>
          <div className="flex-1">
            <span className="font-bold text-[#1A1F2C]">{title}</span>
            <span className="text-[#1A1F2C]"> : </span>
            <span className="text-[#1A1F2C]">{description}</span>
          </div>
        </div>
      );
      return;
    }

    // Détection des listes numérotées simples (sans **)
    const numberedMatch = line.match(/^(\d+)\.\s*(.+)$/);
    if (numberedMatch && !numberedMatch[2].includes('**')) {
      if (listType !== 'numbered') {
        flushList(index);
        listType = 'numbered';
      }
      currentList.push(numberedMatch[2].trim());
      return;
    }

    // Détection des listes à puces normales
    const bulletMatch = line.match(/^[-•]\s*(.+)$/);
    if (bulletMatch && !bulletMatch[1].includes('**')) {
      if (listType !== 'bullet') {
        flushList(index);
        listType = 'bullet';
      }
      currentList.push(bulletMatch[1].trim());
      return;
    }

    // Texte avec ** inline
    flushList(index);
    if (line.includes('**')) {
      const parts = line.split(/\*\*(.+?)\*\*/g);
      elements.push(
        <p key={`text-${index}`} className="text-sm text-[#1A1F2C] leading-relaxed">
          {parts.map((part, i) => {
            if (i % 2 === 0) return part;

            // Déterminer la couleur pour les termes en gras
            let colorClass = 'text-[#1A1F2C]';
            const partLower = part.toLowerCase();

            if (partLower.includes('mode') || partLower.includes('fonction')) {
              colorClass = 'text-[#009639]';
            } else if (partLower.includes('position') || partLower.includes('utilisation')) {
              colorClass = 'text-[#8B5CF6]';
            } else if (partLower.includes('niveau') || partLower.includes('sonore')) {
              colorClass = 'text-[#F59E0B]';
            } else if (partLower.includes('boîtier') || partLower.includes('matériau') || partLower.includes('boitier')) {
              colorClass = 'text-[#10B981]';
            } else if (partLower.includes('timbre') || partLower.includes('cloche')) {
              colorClass = 'text-[#EC4899]';
            }

            return <strong key={i} className={`font-semibold ${colorClass}`}>{part}</strong>;
          })}
        </p>
      );
    } else {
      // Texte normal
      elements.push(
        <p key={`text-${index}`} className="text-sm text-[#1A1F2C] leading-relaxed">
          {line}
        </p>
      );
    }
  });

  flushList(lines.length);

  return <div className="space-y-3">{elements}</div>;
}

export default function ChatBubble({ role, content, timestamp, attachments = [] }: ChatBubbleProps) {
  const [selectedImage, setSelectedImage] = useState<{ url: string; name: string } | null>(null);
  const isUser = role === 'user';

  const safeContent = content || '';
  const safeAttachments = Array.isArray(attachments) ? attachments : [];

  if (safeContent.trim() === '' && safeAttachments.length === 0) {
    return null;
  }

  const parsedData = !isUser && safeContent ? tryParseJSON(safeContent) : null;
  const hasStructuredContent = !isUser && (parsedData || (safeContent && (safeContent.includes('**') || safeContent.includes('\n-') || safeContent.match(/\d+\.\s/))));

  return (
    <>
      <div className={`flex gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'} items-start`}>
        <div className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 shadow-sm ${
          isUser ? 'bg-gradient-to-br from-[#009639] to-[#007A2E]' : 'bg-[#F3F4F6]'
        }`}>
          {isUser ? (
            <User className="w-5 h-5 text-white" />
          ) : (
            <Bot className="w-5 h-5 text-[#6B7280]" />
          )}
        </div>

        <div className={`flex flex-col gap-1.5 ${hasStructuredContent ? 'max-w-[calc(100vw-6rem)] lg:max-w-4xl' : 'max-w-[calc(100vw-6rem)] lg:max-w-2xl'} ${isUser ? 'items-end' : 'items-start'}`}>
          <div className={`px-4 py-3 rounded-2xl shadow-sm break-words ${
            isUser
              ? 'bg-gradient-to-br from-[#009639] to-[#007A2E] text-white'
              : 'bg-white text-[#1A1F2C] border border-[#E5E7EB]'
          } ${hasStructuredContent ? 'px-6 py-5' : ''}`}>
            {safeAttachments.length > 0 && (
              <div className="flex flex-col gap-3 mb-3">
                {safeAttachments.map((attachment, index) => (
                  <div key={index}>
                    {attachment.type.startsWith('image/') ? (
                      <div className="flex flex-col gap-2">
                        <div className="flex items-center gap-2 text-xs">
                          <ImageIcon className={`w-3.5 h-3.5 ${isUser ? 'text-white/80' : 'text-[#009639]'}`} />
                          <span className={`${isUser ? 'text-white/80' : 'text-[#6B7280]'}`}>{attachment.name}</span>
                        </div>
                        <button
                          onClick={() => setSelectedImage({ url: attachment.url, name: attachment.name })}
                          className="relative group rounded-lg overflow-hidden transition-all"
                        >
                          <img
                            src={attachment.url}
                            alt={attachment.name}
                            className="max-w-full max-h-64 w-auto h-auto object-contain rounded-lg"
                            onError={(e) => {
                              console.error('Error loading image:', attachment.url);
                              const target = e.target as HTMLImageElement;
                              target.style.display = 'none';
                              const parent = target.parentElement;
                              if (parent) {
                                parent.innerHTML = `<div class="flex items-center gap-2 p-3 text-sm text-red-500"><svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg><span>Erreur de chargement</span></div>`;
                              }
                            }}
                          />
                          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                            <div className="opacity-0 group-hover:opacity-100 transition-opacity bg-black/60 rounded-full p-2">
                              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                              </svg>
                            </div>
                          </div>
                        </button>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2 text-sm">
                        <span>{attachment.name}</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
            {safeContent.trim() && (
              parsedData ? (
                <FormattedResponse data={parsedData} />
              ) : isUser ? (
                <p className="text-sm leading-relaxed whitespace-pre-wrap">{safeContent}</p>
              ) : (
                <FormattedText text={safeContent} />
              )
            )}
          </div>
          {timestamp && (
            <p className="text-xs text-[#9CA3AF] px-2">
              {new Date(timestamp).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
            </p>
          )}
        </div>
      </div>

      {selectedImage && (
        <div
          className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50"
          onClick={() => setSelectedImage(null)}
        >
          <div className="absolute top-6 left-1/2 transform -translate-x-1/2 bg-white px-6 py-3 rounded-lg shadow-lg z-10">
            <p className="text-sm text-[#1A1F2C] font-medium">{selectedImage.name}</p>
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              setSelectedImage(null);
            }}
            className="absolute top-6 right-6 bg-white text-[#1A1F2C] rounded-full w-10 h-10 flex items-center justify-center hover:bg-gray-100 transition-colors shadow-lg text-2xl font-light z-10"
          >
            ×
          </button>

          <div className="w-full h-full flex items-center justify-center p-20">
            <img
              src={selectedImage.url}
              alt={selectedImage.name}
              className="max-w-full max-h-full object-contain"
              onClick={(e) => e.stopPropagation()}
              onError={(e) => {
                console.error('Error loading image:', selectedImage.url);
                const target = e.target as HTMLImageElement;
                target.style.display = 'none';
              }}
            />
          </div>
        </div>
      )}
    </>
  );
}
