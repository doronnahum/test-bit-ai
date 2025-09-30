import React from 'react';
import { MockProvider } from '@doronnahum/builder-platform.testing.mock-provider';
import { NotFoundPage } from './not-found-page.js';

export const BasicNotFoundPage = () => {
  return (
    <MockProvider>
      <NotFoundPage />
    </MockProvider>
  );
};

export const CustomizedTextNotFoundPage = () => {
  return (
    <MockProvider>
      <NotFoundPage
        title="אופס! נראה שהלכת לאיבוד"
        message="העמוד שחיפשת לא קיים או שהועבר למקום אחר. אולי כדאי לחזור לדף הבית ולנסות שוב."
        homeLinkText="קח אותי לדף הבית"
      />
    </MockProvider>
  );
};

export const CustomImageAndLinkNotFoundPage = () => {
  return (
    <MockProvider>
      <NotFoundPage
        imageUrl="https://images.unsplash.com/photo-1524230507666-384416b32e8e?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=600"
        homeLinkHref="/dashboard"
        message="הדף הזה לא נמצא, אבל תמיד אפשר לחזור לאזור האישי ולהמשיך משם."
        homeLinkText="חזרה לאזור האישי"
      />
    </MockProvider>
  );
};