import React, { type CSSProperties } from 'react';
import { MemoryRouter, Routes, Route, Outlet } from 'react-router-dom';
import { DoronnahumTheme } from '@doronnahum/design.doronnahum-theme';
import { Link, useLocation, useParams, useSearchQuery, useNavigate } from './link.js';

// --- Helper Components for Demo ---

const buttonStyle: CSSProperties = {
  fontFamily: 'inherit',
  fontSize: '14px',
  padding: '8px 16px',
  border: '1px solid transparent',
  borderRadius: 'var(--borders-radius-medium, 8px)',
  backgroundColor: 'var(--colors-primary, #007bff)',
  color: 'var(--colors-text-inverse, white)',
  cursor: 'var(--interactions-cursor-pointer, pointer)',
  transition: 'background-color var(--interactions-transitions-duration-fast, 0.2s)',
};

const RouteInfo = () => {
  const location = useLocation();
  const params = useParams();
  const query = useSearchQuery();
  const navigate = useNavigate();

  return (
    <div style={{
      marginTop: '24px',
      padding: '16px',
      border: '1px solid var(--borders-default-color, #e0e0e0)',
      borderRadius: 'var(--borders-radius-large, 12px)',
      backgroundColor: 'var(--colors-surface-secondary, #f7f9fc)',
      color: 'var(--colors-text-secondary, #333)',
      lineHeight: '1.7',
      fontSize: '14px'
    }}>
      <h4 style={{ margin: '0 0 12px 0', color: 'var(--colors-text-default, #000)' }}>מידע ניווט (Hooks)</h4>
      <p style={{ margin: '4px 0' }}><strong>נתיב נוכחי (location.pathname):</strong> <code>{location.pathname}</code></p>
      <p style={{ margin: '4px 0' }}><strong>פרמטרים (useParams):</strong> <code>{JSON.stringify(params)}</code></p>
      <p style={{ margin: '4px 0' }}><strong>שאילתה (useSearchQuery):</strong> <code>{query.toString()}</code></p>
      <div style={{ display: 'flex', gap: '10px', marginTop: '16px' }}>
        <button style={buttonStyle} onClick={() => navigate(-1)}>חזור אחורה (useNavigate)</button>
        <button style={buttonStyle} onClick={() => navigate('/user/123?source=demo')}>נווט למשתמש (useNavigate)</button>
      </div>
    </div>
  );
};

const DemoPage = () => (
  <>
    <div style={{ minHeight: '80px', padding: '10px', backgroundColor: 'var(--colors-surface-primary, #fff)', borderRadius: 'var(--borders-radius-medium, 8px)' }}>
      <Outlet />
    </div>
    <RouteInfo />
  </>
);

// --- Compositions ---

export const BasicLinks = () => (
  <DoronnahumTheme>
    <MemoryRouter>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', padding: '2rem' }}>
        <p>קישורים בסיסיים:</p>
        <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
          <Link href="/home">קישור פנימי</Link>
          <Link href="https://www.google.com" external>
            קישור חיצוני (לגוגל)
          </Link>
        </div>
      </div>
    </MemoryRouter>
  </DoronnahumTheme>
);

export const LinkInParagraph = () => (
  <DoronnahumTheme>
    <MemoryRouter>
      <div style={{ padding: '2rem', maxWidth: '600px' }}>
        <p style={{ lineHeight: '1.8', color: 'var(--colors-text-default, #333)' }}>
          כדי להתחיל את תהליך תכנון התקציב, תוכלו לעבור אל <Link href="/wizard">אשף התכנון</Link> שלנו.
          האשף ינחה אתכם דרך מספר שאלות בסיסיות ויפיק אומדן ראשוני מהיר.
          לקבלת מידע נוסף על רמות גימור שונות, ניתן לעיין ב<Link href="https://www.bvd.co.il/" external>מדריך המפרטים</Link> באתר בונים וגרים.
          התהליך כולו נועד לצמצם את חוסר הוודאות, להעצים את הבונה הפרטי, ולשמש כלי עזר משמעותי לקבלת החלטות.
        </p>
      </div>
    </MemoryRouter>
  </DoronnahumTheme>
);

export const InteractiveHooksDemo = () => (
  <DoronnahumTheme>
    <MemoryRouter initialEntries={['/home']}>
      <div style={{ padding: '2rem', fontFamily: 'var(--typography-font-family, sans-serif)', maxWidth: '800px' }}>
        <h3 style={{ color: 'var(--colors-text-default, #000)' }}>הדגמת Hooks של ניווט</h3>
        <p style={{ color: 'var(--colors-text-secondary, #555)' }}>
          לחצו על הקישורים למטה כדי לשנות את הכתובת ולראות את המידע מתעדכן בזמן אמת.
        </p>
        <nav style={{ display: 'flex', gap: '24px', marginBottom: '24px', paddingBottom: '16px', borderBottom: '1px solid var(--borders-default-color, #e0e0e0)' }}>
          <Link href="/home">דף הבית</Link>
          <Link href="/user/456?plan=standard&from=nav">פרופיל משתמש</Link>
          <Link href="/contact-us">צור קשר</Link>
        </nav>
        <Routes>
          <Route path="/" element={<DemoPage />}>
            <Route path="home" element={<p>תוכן דף הבית.</p>} />
            <Route path="user/:userId" element={<p>תוכן עמוד פרופיל המשתמש.</p>} />
            <Route path="contact-us" element={<p>תוכן עמוד יצירת הקשר.</p>} />
            <Route index element={<p>ברוכים הבאים! בחרו קישור מהתפריט.</p>} />
          </Route>
        </Routes>
      </div>
    </MemoryRouter>
  </DoronnahumTheme>
);