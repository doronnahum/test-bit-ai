import React from 'react';
import { MockProvider } from '@doronnahum/builder-platform.testing.mock-provider';
import { DoronnahumTheme } from '@doronnahum/design.doronnahum-theme';
import { mockMessage } from '@doronnahum/ai.entities.message';
import { ChatMessage } from './chat-message.js';

const ChatContainer = ({ children }: { children: React.ReactNode }) => (
  <div
    style={{
      maxWidth: '700px',
      margin: '0 auto',
      padding: 'var(--spacing-large)',
      backgroundColor: 'var(--colors-surface-background)',
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--spacing-default)',
    }}
  >
    {children}
  </div>
);

export const UserMessageExample = () => {
  const userMessage = mockMessage({
    role: 'user',
    text: 'כמה אמור לעלות בית של 150 מ"ר ברמת גימור סטנדרטית?',
  });

  return (
    <MockProvider>
      <DoronnahumTheme>
        <ChatContainer>
          <ChatMessage message={userMessage} />
        </ChatContainer>
      </DoronnahumTheme>
    </MockProvider>
  );
};

export const AssistantMessageExample = () => {
  const assistantMessage = mockMessage({
    role: 'assistant',
    text: 'על פי הנתונים שלנו, בניית בית בגודל 150 מ"ר ברמת גימור "תמורה גבוהה לכסף" (סטנדרט) תעלה בין 1,200,000 ל-1,650,000 ש"ח. האם תרצה שאפרט את חלוקת התקציב המשוערת?',
  });

  return (
    <MockProvider>
      <DoronnahumTheme>
        <ChatContainer>
          <ChatMessage message={assistantMessage} />
        </ChatContainer>
      </DoronnahumTheme>
    </MockProvider>
  );
};

export const FullConversationExample = () => {
  const messages = [
    mockMessage({
      role: 'user',
      text: 'אני רוצה להתחיל לתכנן את בית החלומות שלי, אבל אין לי מושג מאיפה להתחיל עם התקציב.',
    }),
    mockMessage({
      role: 'assistant',
      text: 'בשביל זה אני כאן! בוא נתחיל עם כמה שאלות בסיסיות. מה השטח הבנוי הרצוי במ"ר?',
    }),
    mockMessage({
      role: 'user',
      text: 'אני חושב על בערך 200 מ"ר.',
    }),
    mockMessage({
      role: 'assistant',
      text: 'מצוין. ואיזו רמת גימור מעניינת אותך? חסכוני, סטנדרט, איכותי או יוקרתי?',
    }),
    mockMessage({
      role: 'user',
      text: 'אני רוצה משהו איכותי, אבל לא יקר מדי. אולי בין סטנדרט לאיכותי.',
    }),
    mockMessage({
      role: 'assistant',
      text: 'הבנתי. בהתבסס על 200 מ"ר ורמת גימור איכותית, האומדן הראשוני נע בין 2,200,000 ל-3,000,000 ש"ח. ככל שנתקדם בשיחה ונדייק את הפרטים, האומדן יהפוך למדויק יותר.',
    }),
  ];

  return (
    <MockProvider>
      <DoronnahumTheme>
        <ChatContainer>
          {messages.map((msg) => (
            <ChatMessage key={msg.id} message={msg} />
          ))}
        </ChatContainer>
      </DoronnahumTheme>
    </MockProvider>
  );
};