import React, { useState } from 'react';
import { DoronnahumTheme } from '@doronnahum/design.doronnahum-theme';
import { MemoryRouter } from 'react-router-dom';
import { SpecificationChat } from './specification-chat.js';
import type { Message } from './message-type.js';

const mockAiResponses = {
  default: "אני כאן כדי לעזור. על איזה חלק במפרט תרצה לשאול? למשל: ריצוף, מטבח, או שלד הבניין.",
  "עלות ריצוף": "עלות הריצוף תלויה מאוד בסוג האריח. גרניט פורצלן סטנדרטי יכול לעלות 100-200 ₪ למטר, בעוד שיש טבעי יכול להגיע גם ל-800 ₪ למטר ומעלה. מהי רמת הגימור שחשבת עליה?",
  "רמת גימור": "רמות הגימור משפיעות משמעותית על התקציב. למשל:\n- **חסכוני**: 6,000–8,000 ₪/מ\"ר\n- **סטנדרט**: 8,000–11,000 ₪/מ\"ר\n- **איכותי**: 11,000–15,000 ₪/מ\"ר\n- **פרימיום**: 15,000+ ₪/מ\"ר",
};

const getAiResponse = (userMessage: string): string => {
  if (userMessage.includes("עלות ריצוף")) {
    return mockAiResponses["עלות ריצוף"];
  }
  if (userMessage.includes("רמת גימור")) {
    return mockAiResponses["רמת גימור"];
  }
  return mockAiResponses.default;
};

export const InteractiveSpecificationChat = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: 'ai',
      text: 'שלום! אני יועץ הבנייה הדיגיטלי שלך. אני כאן כדי לעזור לך לבנות את המפרט המושלם ולקבל אומדן עלויות. במה אוכל לעזור היום?',
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);

  const handleSendMessage = (text: string) => {
    const userMessage: Message = { id: Date.now().toString(), sender: 'user', text };
    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    setTimeout(() => {
      const aiResponseText = getAiResponse(text);
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: aiResponseText,
      };
      setMessages((prev) => [...prev, aiMessage]);
      setIsLoading(false);
    }, 1500);
  };

  return (
    <DoronnahumTheme>
      <MemoryRouter>
        <div style={{ padding: '32px', display: 'flex', justifyContent: 'center', backgroundColor: 'var(--colors-surface-secondary)' }}>
          <SpecificationChat
            messages={messages}
            onSendMessage={handleSendMessage}
            isLoading={isLoading}
          />
        </div>
      </MemoryRouter>
    </DoronnahumTheme>
  );
};


const initialMessages: Message[] = [
    { id: 'm1', sender: 'ai', text: 'שלום, אני רואה שהתחלתם לעבוד על המפרט. במה אוכל לסייע?' },
    { id: 'm2', sender: 'user', text: 'היי, אני מתלבט לגבי סוג החלונות. מה ההבדל במחיר בין אלומיניום רגיל לבין פרופיל בלגי?' },
    { id: 'm3', sender: 'ai', text: 'בהחלט. פרופיל בלגי נחשב יוקרתי יותר ויכול להיות יקר ב-40% עד 70% מאלומיניום סטנדרטי, תלוי ביצרן ובמורכבות. הוא מציע מראה דק ואלגנטי יותר. האם תרצה שאפרט על יתרונות וחסרונות נוספים?' },
];

export const ChatWithExistingConversation = () => {
    const [messages, setMessages] = useState<Message[]>(initialMessages);
    const [isLoading, setIsLoading] = useState(false);
  
    const handleSendMessage = (text: string) => {
      const userMessage: Message = { id: Date.now().toString(), sender: 'user', text };
      setMessages((prev) => [...prev, userMessage]);
      setIsLoading(true);
  
      setTimeout(() => {
        const aiMessage: Message = {
          id: (Date.now() + 1).toString(),
          sender: 'ai',
          text: "כמובן. בנוסף למראה, פרופיל בלגי מציע בידוד תרמי ואקוסטי טוב יותר בדרך כלל, אך דורש תחזוקה מדוקדקת יותר למניעת חלודה אם הוא עשוי מברזל.",
        };
        setMessages((prev) => [...prev, aiMessage]);
        setIsLoading(false);
      }, 1200);
    };

    return (
        <DoronnahumTheme>
          <MemoryRouter>
            <div style={{ padding: '32px', display: 'flex', justifyContent: 'center', backgroundColor: 'var(--colors-surface-secondary)' }}>
              <SpecificationChat
                messages={messages}
                onSendMessage={handleSendMessage}
                isLoading={isLoading}
              />
            </div>
          </MemoryRouter>
        </DoronnahumTheme>
      );
}

export const LoadingStateExample = () => {
    const loadingMessages: Message[] = [
        { id: 'l1', sender: 'user', text: 'תוכלי להשוות לי עלויות למטבח בין נגר פרטי לחברות מטבחים גדולות?' },
    ];

    return (
      <DoronnahumTheme>
        <MemoryRouter>
          <div style={{ padding: '32px', display: 'flex', justifyContent: 'center', backgroundColor: 'var(--colors-surface-secondary)' }}>
            <SpecificationChat
              messages={loadingMessages}
              onSendMessage={() => {}}
              isLoading={true}
              inputPlaceholder="מחשב את תשובתי..."
            />
          </div>
        </MemoryRouter>
      </DoronnahumTheme>
    );
  };