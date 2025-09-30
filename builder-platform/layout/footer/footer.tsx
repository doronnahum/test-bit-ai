import type { ReactNode, CSSProperties } from 'react';
import { Logo } from '@doronnahum/design.content.logo';
import { Link } from '@doronnahum/design.navigation.link';
import classNames from 'classnames';
import type { FooterLinkGroupType } from './footer-link-group-type.js';
import type { SocialLinkType } from './social-link-type.js';
import styles from './footer.module.scss';

const DEFAULT_LINK_GROUPS: FooterLinkGroupType[] = [
  {
    title: `Platform`,
    links: [
      { label: `Specifications`, href: `/specifications` },
      { label: `Estimates`, href: `/estimates` },
      { label: `AI Assistant`, href: `/ai-assistant` },
      { label: `Reports`, href: `/reports` },
    ],
  },
  {
    title: `Company`,
    links: [
      { label: `About Us`, href: `/about` },
      { label: `Careers`, href: `/careers` },
      { label: `Contact`, href: `/contact-us` },
    ],
  },
];

const DEFAULT_COPYRIGHT = `© ${new Date().getFullYear()} Builder Platform. All rights reserved.`;

export type FooterProps = {
  /**
   * The logo to display in the footer.
   */
  logo?: ReactNode;
  /**
   * An array of link groups to display in the footer.
   */
  linkGroups?: FooterLinkGroupType[];
  /**
   * An array of social media links.
   */
  socialLinks?: SocialLinkType[];
  /**
   * The copyright text to display.
   */
  copyrightText?: string;
  /**
   * Additional class name for the root element.
   */
  className?: string;
  /**
   * Custom styles for the root element.
   */
  style?: CSSProperties;
};

export function Footer({
  logo = <Logo name="Builder" slogan="Plan. Build. Succeed." />,
  linkGroups = DEFAULT_LINK_GROUPS,
  socialLinks = [],
  copyrightText = DEFAULT_COPYRIGHT,
  className,
  style,
}: FooterProps) {
  return (
    <footer className={classNames(styles.footer, className)} style={style}>
      <div className={styles.mainContent}>
        <div className={styles.brandInfo}>{logo}</div>
        <div className={styles.linksContainer}>
          {linkGroups.map((group) => (
            <div key={group.title} className={styles.linkGroup}>
              <h4 className={styles.groupTitle}>{group.title}</h4>
              <ul className={styles.linkList}>
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className={styles.linkItem}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className={styles.bottomBar}>
        <span className={styles.copyright}>{copyrightText}</span>
        {socialLinks.length > 0 ? (
          <div className={styles.socialLinks}>
            {socialLinks.map((social) => (
              <Link
                key={social.name}
                href={social.href}
                external
                className={styles.socialLink}
              >
                {social.icon}
              </Link>
            ))}
          </div>
        ) : null}
      </div>
    </footer>
  );
}