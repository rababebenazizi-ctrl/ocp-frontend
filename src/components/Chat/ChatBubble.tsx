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

function tryParseJSON(text: string): ParsedResponse | null {
  try {
    // Nettoyer le texte
    let cleanText = text.trim();

    // Si le texte commence par { et contient des champs JSON, essayer de le parser
    if (cleanText.includes('"Probleme"') || cleanText.includes('"Solution"') || cleanText.includes('"Cause_probable"')) {
      // Trouver le début et la fin du JSON
      const startIndex = cleanText.indexOf('{');
      const lastIndex = cleanText.lastIndexOf('}');

      if (startIndex !== -1 && lastIndex !== -1) {
        cleanText = cleanText.substring(startIndex, lastIndex + 1);
      }

      const parsed = JSON.parse(cleanText);
      if (parsed && typeof parsed === 'object' && (parsed.Probleme || parsed.Solution)) {
        return parsed;
      }
    }
  } catch (error) {
    console.log('Failed to parse JSON:', error);
  }
  return null;
}

function FormattedResponse({ data }: { data: ParsedResponse }) {
  return (
    <div className="space-y-4">
      {data.Probleme && (
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-red-600">
            <AlertCircle className="w-5 h-5" />
            <h3 className="font-semibold text-base">Problème identifié</h3>
          </div>
          <p className="text-sm text-[#1A1F2C] pl-7">{data.Probleme}</p>
        </div>
      )}

      {data.Cause_probable && (
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-orange-600">
            <Lightbulb className="w-5 h-5" />
            <h3 className="font-semibold text-base">Cause probable</h3>
          </div>
          <p className="text-sm text-[#1A1F2C] pl-7">{data.Cause_probable}</p>
        </div>
      )}

      {data.Solution && Array.isArray(data.Solution) && data.Solution.length > 0 && (
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-blue-600">
            <Wrench className="w-5 h-5" />
            <h3 className="font-semibold text-base">Solution recommandée</h3>
          </div>
          <ol className="space-y-2 pl-7">
            {data.Solution.map((step, index) => (
              <li key={index} className="text-sm text-[#1A1F2C] flex gap-2">
                <span className="font-semibold text-blue-600 flex-shrink-0">{index + 1}.</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>
      )}

      {data.Prevention && (
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-green-600">
            <Shield className="w-5 h-5" />
            <h3 className="font-semibold text-base">Prévention</h3>
          </div>
          <p className="text-sm text-[#1A1F2C] pl-7">{data.Prevention}</p>
        </div>
      )}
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
                <span className="font-semibold text-blue-600 flex-shrink-0">{i + 1}.</span>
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
                <span className="text-blue-600 flex-shrink-0">•</span>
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
        colorClass = 'text-blue-600';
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
        colorClass = 'text-blue-600';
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
      let labelColor = 'text-[#3BA3F2]'; // Bleu par défaut

      if (boldPart.toLowerCase().includes('mode') || boldPart.toLowerCase().includes('fonction')) {
        labelColor = 'text-[#3BA3F2]'; // Bleu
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
          <span className="font-bold text-blue-600 flex-shrink-0 text-base">{number}.</span>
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
              colorClass = 'text-[#3BA3F2]';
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

  if ((!content || content.trim() === '') && (!attachments || attachments.length === 0)) {
    console.warn('ChatBubble: Empty message received', { role, timestamp });
    return null;
  }

  const parsedData = !isUser && content ? tryParseJSON(content) : null;
  const hasStructuredContent = !isUser && (parsedData || (content && (content.includes('**') || content.includes('\n-') || content.match(/\d+\.\s/))));

  return (
    <>
      <div className={`flex gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'} items-start`}>
        <div className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 shadow-sm ${
          isUser ? 'bg-gradient-to-br from-[#3BA3F2] to-[#2B8FD9]' : 'bg-[#F3F4F6]'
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
              ? 'bg-gradient-to-br from-[#3BA3F2] to-[#2B8FD9] text-white'
              : 'bg-white text-[#1A1F2C] border border-[#E5E7EB]'
          } ${hasStructuredContent ? 'px-6 py-5' : ''}`}>
            {attachments.length > 0 && (
              <div className="flex flex-col gap-2 mb-2">
                {attachments.map((attachment, index) => (
                  <div key={index}>
                    {attachment.type.startsWith('image/') ? (
                      <button
                        onClick={() => setSelectedImage({ url: attachment.url, name: attachment.name })}
                        className="flex items-center gap-2 text-sm hover:opacity-80 transition-opacity"
                      >
                        <ImageIcon className={`w-4 h-4 ${isUser ? 'text-white' : 'text-[#3BA3F2]'}`} />
                        <span className={isUser ? 'text-white' : 'text-[#1A1F2C]'}>{attachment.name}</span>
                      </button>
                    ) : (
                      <div className="flex items-center gap-2 text-sm">
                        <span>{attachment.name}</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
            {content && content.trim() && (
              parsedData ? (
                <FormattedResponse data={parsedData} />
              ) : isUser ? (
                <p className="text-sm leading-relaxed whitespace-pre-wrap">{content}</p>
              ) : (
                <FormattedText text={content} />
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
