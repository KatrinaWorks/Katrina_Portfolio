import { useId } from 'react';
import type { ToolItem } from '../data/portfolioData';

export function ToolLogoMark({
  iconKey,
  isExtrusionLayer = false,
  extrusionTone,
  className,
  flat = false,
}: {
  iconKey: ToolItem['iconKey'];
  isExtrusionLayer?: boolean;
  extrusionTone?: number;
  className?: string;
  flat?: boolean;
}) {
  const uid = useId().replace(/:/g, '');
  const cls = className ?? 'w-24 h-24 md:w-28 md:h-28';
  const style = isExtrusionLayer
    ? {
        filter: `brightness(${(extrusionTone ?? 0.44).toFixed(2)}) saturate(0.88) contrast(1.08)`,
      }
    : flat
      ? undefined
      : {
          filter:
            'drop-shadow(0 2px 3px rgba(5, 26, 36, 0.25)) drop-shadow(0 12px 18px rgba(5, 26, 36, 0.22))',
        };

  switch (iconKey) {
    case 'excel':
      return (
        <svg viewBox="0 0 64 64" className={cls} style={style} aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-ex-body`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#45DC97" />
              <stop offset="48%" stopColor="#1FA363" />
              <stop offset="100%" stopColor="#0B5C30" />
            </linearGradient>
            <linearGradient id={`${uid}-ex-front`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#2FC17D" />
              <stop offset="55%" stopColor="#187E49" />
              <stop offset="100%" stopColor="#0D4224" />
            </linearGradient>
            <linearGradient id={`${uid}-ex-gloss`} x1="0" y1="0" x2="0.4" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.34" />
              <stop offset="55%" stopColor="#FFFFFF" stopOpacity="0.04" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0.18" />
            </linearGradient>
          </defs>
          <rect x="18" y="10" width="36" height="44" rx="5.5" fill={`url(#${uid}-ex-body)`} />
          <rect x="36" y="10" width="18" height="22" rx="2" fill="#52E5A1" opacity="0.42" />
          <rect x="36" y="32" width="18" height="22" rx="2" fill="#073B1F" opacity="0.62" />
          <rect x="18" y="10" width="36" height="44" rx="5.5" fill={`url(#${uid}-ex-gloss)`} />
          {!isExtrusionLayer && (
            <rect
              x="18.75"
              y="10.75"
              width="34.5"
              height="42.5"
              rx="4.75"
              fill="none"
              stroke="#FFFFFF"
              strokeOpacity="0.28"
              strokeWidth="1.2"
            />
          )}
          {!isExtrusionLayer && (
            <rect x="11" y="20" width="28" height="28" rx="5.5" fill="#041F10" opacity="0.32" />
          )}
          <rect x="10" y="18" width="28" height="28" rx="5.5" fill={`url(#${uid}-ex-front)`} />
          {!isExtrusionLayer && (
            <>
              <rect x="10" y="18" width="28" height="28" rx="5.5" fill={`url(#${uid}-ex-gloss)`} />
              <rect
                x="10.75"
                y="18.75"
                width="26.5"
                height="26.5"
                rx="4.75"
                fill="none"
                stroke="#FFFFFF"
                strokeOpacity="0.45"
                strokeWidth="1.3"
              />
              <path
                d="M18.5 26.3L24 33.3L18.5 40.3H22.2L25.8 35.4L29.4 40.3H33.1L27.6 33.3L33 26.3H29.3L25.9 31L22.4 26.3H18.5Z"
                fill="#062916"
                opacity="0.45"
              />
            </>
          )}
          <path
            d="M18.5 25L24 32L18.5 39H22.2L25.8 34.1L29.4 39H33.1L27.6 32L33 25H29.3L25.9 29.7L22.4 25H18.5Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'sheets':
      return (
        <svg viewBox="0 0 64 64" className={cls} style={style} aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-sh-grad`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#42E093" />
              <stop offset="50%" stopColor="#16A35E" />
              <stop offset="100%" stopColor="#075B31" />
            </linearGradient>
            <linearGradient id={`${uid}-sh-gloss`} x1="0" y1="0" x2="0.35" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.32" />
              <stop offset="52%" stopColor="#FFFFFF" stopOpacity="0.02" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0.2" />
            </linearGradient>
          </defs>
          <path
            d="M18 8H40L50 18V52C50 54.2 48.2 56 46 56H18C15.8 56 14 54.2 14 52V12C14 9.8 15.8 8 18 8Z"
            fill={`url(#${uid}-sh-grad)`}
          />
          {!isExtrusionLayer && (
            <path
              d="M18 8H40L50 18V52C50 54.2 48.2 56 46 56H18C15.8 56 14 54.2 14 52V12C14 9.8 15.8 8 18 8Z"
              fill={`url(#${uid}-sh-gloss)`}
            />
          )}
          <path d="M40 8L50 18H40V8Z" fill="#B6F0D2" />
          <path d="M40 18L50 28V18H40Z" fill="#043D20" opacity="0.32" />
          {!isExtrusionLayer && (
            <g transform="translate(0, 1.3)" opacity="0.38">
              <rect x="21" y="27" width="22" height="18" rx="1.5" fill="none" stroke="#042E18" strokeWidth="2.6" />
              <line x1="21" y1="33" x2="43" y2="33" stroke="#042E18" strokeWidth="2.3" />
              <line x1="21" y1="39" x2="43" y2="39" stroke="#042E18" strokeWidth="2.3" />
              <line x1="31" y1="27" x2="31" y2="45" stroke="#042E18" strokeWidth="2.3" />
            </g>
          )}
          <rect x="21" y="27" width="22" height="18" rx="1.5" fill="none" stroke="#FFFFFF" strokeWidth="2.5" />
          <line x1="21" y1="33" x2="43" y2="33" stroke="#FFFFFF" strokeWidth="2.2" />
          <line x1="21" y1="39" x2="43" y2="39" stroke="#FFFFFF" strokeWidth="2.2" />
          <line x1="31" y1="27" x2="31" y2="45" stroke="#FFFFFF" strokeWidth="2.2" />
        </svg>
      );

    case 'appscript':
      return (
        <svg viewBox="0 0 64 64" className={cls} style={style} aria-hidden="true">
          <defs>
            <radialGradient id={`${uid}-as-sphere`} cx="32%" cy="28%" r="72%">
              <stop offset="0%" stopColor="#8CC1FF" />
              <stop offset="48%" stopColor="#2F7CF2" />
              <stop offset="100%" stopColor="#0E3E8A" />
            </radialGradient>
            <linearGradient id={`${uid}-as-rim`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.06" />
            </linearGradient>
          </defs>
          <circle cx="32" cy="32" r="23" fill={`url(#${uid}-as-sphere)`} />
          {!isExtrusionLayer && (
            <>
              <ellipse cx="26" cy="21" rx="12" ry="6" transform="rotate(-22 26 21)" fill="#FFFFFF" opacity="0.2" />
              <circle cx="32" cy="32" r="21.8" fill="none" stroke={`url(#${uid}-as-rim)`} strokeWidth="1.6" />
              <g transform="translate(0, 1.5)" opacity="0.38">
                <path d="M27 21L16 32L27 43" fill="none" stroke="#082454" strokeWidth="4.6" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M37 21L48 32L37 43" fill="none" stroke="#082454" strokeWidth="4.6" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="32" cy="32" r="3.6" fill="#082454" />
              </g>
            </>
          )}
          <path d="M27 21L16 32L27 43" fill="none" stroke="#FFFFFF" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M37 21L48 32L37 43" fill="none" stroke="#E0EEFF" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="32" cy="32" r="3.5" fill="#FFFFFF" />
        </svg>
      );

    case 'airtable':
      return (
        <svg viewBox="0 0 64 64" className={cls} style={style} aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-at-top`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFE173" />
              <stop offset="100%" stopColor="#D98F00" />
            </linearGradient>
            <linearGradient id={`${uid}-at-right`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#62DBFF" />
              <stop offset="100%" stopColor="#067FB0" />
            </linearGradient>
            <linearGradient id={`${uid}-at-left`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FF6E93" />
              <stop offset="100%" stopColor="#B80D3A" />
            </linearGradient>
          </defs>
          <path d="M32 10L53 19L32 28L11 19L32 10Z" fill={`url(#${uid}-at-top)`} />
          <path d="M34 31L54 22V44L34 53V31Z" fill={`url(#${uid}-at-right)`} />
          <path d="M10 23L29 31.5V52L10 43V23Z" fill={`url(#${uid}-at-left)`} />
          {!isExtrusionLayer && (
            <>
              <path d="M32 10.7L51.5 19L32 27.3L12.5 19Z" fill="none" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="1.1" />
              <path d="M34.8 31.5L53.2 23.2V43.4L34.8 51.7Z" fill="none" stroke="#FFFFFF" strokeOpacity="0.28" strokeWidth="1" />
              <path d="M10.8 24.1L28.2 32V50.7L10.8 42.4Z" fill="none" stroke="#FFFFFF" strokeOpacity="0.28" strokeWidth="1" />
            </>
          )}
        </svg>
      );

    case 'shopify':
      return (
        <svg viewBox="0 0 64 64" className={cls} style={style} aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-sp-front`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#C4E879" />
              <stop offset="55%" stopColor="#8BBF3C" />
              <stop offset="100%" stopColor="#5D8720" />
            </linearGradient>
            <linearGradient id={`${uid}-sp-side`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6A9B43" />
              <stop offset="100%" stopColor="#3B5D22" />
            </linearGradient>
          </defs>
          <path
            d="M47.5 17.5C47.4 16.7 46.7 16.2 46 16.1C45.3 16 42.2 15.8 42.2 15.8C42.2 15.8 39.7 13.4 39.4 13.1C39.1 12.8 38.5 12.9 38.3 13C38.2 13 37.3 13.3 36.1 13.7C35.5 11.9 34.4 10.3 32.3 10.3C32.1 10.3 31.9 10.3 31.7 10.4C30.9 9.4 29.9 8.9 28.9 8.9C24.7 8.9 22.6 14.1 22 16.8C19.6 17.5 17.9 18.1 17.7 18.1C16.4 18.5 16.3 18.6 16.1 19.9C16 20.9 12 50.8 12 50.8L41.8 56L52 53.5C52 53.5 47.6 18.2 47.5 17.5Z"
            fill={`url(#${uid}-sp-front)`}
          />
          <path d="M46 16.1C45.3 16 42.2 15.8 42.2 15.8L41.8 56L52 53.5L47.5 17.5C47.4 16.7 46.7 16.2 46 16.1Z" fill={`url(#${uid}-sp-side)`} />
          {!isExtrusionLayer && (
            <path
              d="M32.4 28.1L30.8 33C30.8 33 29.2 32.1 27.4 32.2C24.7 32.4 24.7 34.1 24.7 34.5C24.9 36.9 31.2 37.5 31.6 43C31.9 47.4 29.2 50.4 25.4 50.6C20.8 50.9 18.3 48.2 18.3 48.2L19.3 44.1C19.3 44.1 21.9 46.1 24 46C25.3 45.9 25.8 44.8 25.8 44.2C25.6 41.1 20.4 41.3 20 36.2C19.7 31.9 22.6 27.5 28.9 27.1C31.2 27 32.4 28.1 32.4 28.1Z"
              fill="#355213"
              opacity="0.4"
            />
          )}
          <path
            d="M32.4 26.8L30.8 31.7C30.8 31.7 29.2 30.8 27.4 30.9C24.7 31.1 24.7 32.8 24.7 33.2C24.9 35.6 31.2 36.2 31.6 41.7C31.9 46.1 29.2 49.1 25.4 49.3C20.8 49.6 18.3 46.9 18.3 46.9L19.3 42.8C19.3 42.8 21.9 44.8 24 44.7C25.3 44.6 25.8 43.5 25.8 42.9C25.6 39.8 20.4 40 20 34.9C19.7 30.6 22.6 26.2 28.9 25.8C31.2 25.7 32.4 26.8 32.4 26.8Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'merchant':
      return (
        <svg viewBox="0 0 64 64" className={cls} style={style} aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-mc-body`} x1="0" y1="0" x2="0.4" y2="1">
              <stop offset="0%" stopColor="#5C9AFF" />
              <stop offset="50%" stopColor="#326DE0" />
              <stop offset="100%" stopColor="#1B3E94" />
            </linearGradient>
            <linearGradient id={`${uid}-mc-roof`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#85B6FF" />
              <stop offset="100%" stopColor="#4B86EC" />
            </linearGradient>
          </defs>
          <path d="M12 24L16 12H48L52 24H12Z" fill={`url(#${uid}-mc-roof)`} />
          <path d="M12 24H52V50C52 52.2 50.2 54 48 54H16C13.8 54 12 52.2 12 50V24Z" fill={`url(#${uid}-mc-body)`} />
          <path d="M12 24C12 27.3 14.7 30 18 30C21.3 30 24 27.3 24 24" fill="#FBC824" />
          <path d="M24 24C24 27.3 26.7 30 30 30C33.3 30 36 27.3 36 24" fill="#EF4E40" />
          <path d="M36 24C36 27.3 38.7 30 42 30C45.3 30 48 27.3 48 24" fill="#3DB95E" />
          {!isExtrusionLayer && <circle cx="32" cy="43.3" r="5.1" fill="#0F2A6B" opacity="0.4" />}
          <circle cx="32" cy="42" r="5" fill="#FFFFFF" />
        </svg>
      );

    case 'finale':
      return (
        <svg viewBox="0 0 64 64" className={cls} style={style} aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-fn-grad`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#2F8CE6" />
              <stop offset="52%" stopColor="#1458A8" />
              <stop offset="100%" stopColor="#062242" />
            </linearGradient>
            <linearGradient id={`${uid}-fn-gloss`} x1="0" y1="0" x2="0.3" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.3" />
              <stop offset="55%" stopColor="#FFFFFF" stopOpacity="0" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0.2" />
            </linearGradient>
          </defs>
          <rect x="12" y="12" width="40" height="40" rx="9" fill={`url(#${uid}-fn-grad)`} />
          {!isExtrusionLayer && (
            <>
              <rect x="12" y="12" width="40" height="40" rx="9" fill={`url(#${uid}-fn-gloss)`} />
              <rect
                x="13"
                y="13"
                width="38"
                height="38"
                rx="8"
                fill="none"
                stroke="#FFFFFF"
                strokeOpacity="0.38"
                strokeWidth="1.4"
              />
              <path d="M23 21.3H42V27.3H29V31.3H39V37.3H29V46.3H23V21.3Z" fill="#041933" opacity="0.45" />
              <circle cx="43" cy="43.3" r="4" fill="#041933" opacity="0.45" />
            </>
          )}
          <path d="M23 20H42V26H29V30H39V36H29V45H23V20Z" fill="#FFFFFF" />
          <circle cx="43" cy="42" r="4" fill="#56CCF2" />
        </svg>
      );

    case 'asm':
      return (
        <svg viewBox="0 0 64 64" className={cls} style={style} aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-asm-grad`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#2F5D73" />
              <stop offset="50%" stopColor="#12303F" />
              <stop offset="100%" stopColor="#031118" />
            </linearGradient>
            <linearGradient id={`${uid}-asm-gloss`} x1="0" y1="0" x2="0.2" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.26" />
              <stop offset="52%" stopColor="#FFFFFF" stopOpacity="0" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0.2" />
            </linearGradient>
          </defs>
          <rect x="10" y="14" width="44" height="36" rx="9" fill={`url(#${uid}-asm-grad)`} />
          {!isExtrusionLayer && (
            <>
              <rect x="10" y="14" width="44" height="36" rx="9" fill={`url(#${uid}-asm-gloss)`} />
              <rect
                x="11"
                y="15"
                width="42"
                height="34"
                rx="8"
                fill="none"
                stroke="#FFFFFF"
                strokeOpacity="0.34"
                strokeWidth="1.4"
              />
              <text
                x="32"
                y="38.2"
                textAnchor="middle"
                fill="#020B10"
                opacity="0.65"
                fontSize="14"
                fontWeight="700"
                fontFamily="sans-serif"
                letterSpacing="1"
              >
                ASM
              </text>
            </>
          )}
          <text
            x="32"
            y="37"
            textAnchor="middle"
            fill="#F6FCFF"
            fontSize="14"
            fontWeight="700"
            fontFamily="sans-serif"
            letterSpacing="1"
          >
            ASM
          </text>
        </svg>
      );

    case 'zendesk':
      return (
        <svg viewBox="0 0 64 64" className={cls} style={style} aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-zd-grad`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#178594" />
              <stop offset="55%" stopColor="#084B54" />
              <stop offset="100%" stopColor="#021D22" />
            </linearGradient>
          </defs>
          <path d="M12 16H30L12 38V16Z" fill={`url(#${uid}-zd-grad)`} />
          <path d="M30 48H12C12 41.9 16 37 21 37C26 37 30 41.9 30 48Z" fill={`url(#${uid}-zd-grad)`} />
          <path d="M52 48H34L52 26V48Z" fill={`url(#${uid}-zd-grad)`} />
          <path d="M34 16H52C52 22.1 48 27 43 27C38 27 34 22.1 34 16Z" fill={`url(#${uid}-zd-grad)`} />
          {!isExtrusionLayer && (
            <>
              <path d="M13 17H28L13 35.5Z" fill="none" stroke="#FFFFFF" strokeOpacity="0.28" strokeWidth="1" />
              <path d="M51 47H36L51 28.5Z" fill="none" stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="1" />
            </>
          )}
        </svg>
      );

    case 'chargebee':
      return (
        <svg viewBox="0 0 64 64" className={cls} style={style} aria-hidden="true">
          <defs>
            <radialGradient id={`${uid}-cb-sphere`} cx="32%" cy="28%" r="72%">
              <stop offset="0%" stopColor="#FFC16E" />
              <stop offset="48%" stopColor="#FF7B1A" />
              <stop offset="100%" stopColor="#B83F00" />
            </radialGradient>
          </defs>
          <circle cx="32" cy="32" r="22" fill={`url(#${uid}-cb-sphere)`} />
          {!isExtrusionLayer && (
            <>
              <ellipse cx="26" cy="21" rx="11" ry="5.5" transform="rotate(-22 26 21)" fill="#FFFFFF" opacity="0.24" />
              <circle cx="32" cy="32" r="20.8" fill="none" stroke="#FFFFFF" strokeOpacity="0.42" strokeWidth="1.5" />
              <g transform="translate(0, 1.4)" opacity="0.35">
                <path
                  d="M39.5 23.5C37.5 21.6 34.9 20.5 32 20.5C25.6 20.5 20.5 25.6 20.5 32C20.5 38.4 25.6 43.5 32 43.5C35.1 43.5 37.9 42.3 39.9 40.2"
                  fill="none"
                  stroke="#6E2200"
                  strokeWidth="5.2"
                  strokeLinecap="round"
                />
                <circle cx="36" cy="32" r="3" fill="#6E2200" />
              </g>
            </>
          )}
          <path
            d="M39.5 23.5C37.5 21.6 34.9 20.5 32 20.5C25.6 20.5 20.5 25.6 20.5 32C20.5 38.4 25.6 43.5 32 43.5C35.1 43.5 37.9 42.3 39.9 40.2"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <circle cx="36" cy="32" r="3" fill="#FFFFFF" />
        </svg>
      );

    case 'slack':
      return (
        <svg viewBox="0 0 64 64" className={cls} style={style} aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-sl-pink`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FF4F84" />
              <stop offset="100%" stopColor="#B80D40" />
            </linearGradient>
            <linearGradient id={`${uid}-sl-blue`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#6CE0FF" />
              <stop offset="100%" stopColor="#149AC7" />
            </linearGradient>
            <linearGradient id={`${uid}-sl-green`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#48DE9D" />
              <stop offset="100%" stopColor="#168A59" />
            </linearGradient>
            <linearGradient id={`${uid}-sl-gold`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFD25C" />
              <stop offset="100%" stopColor="#C9880A" />
            </linearGradient>
          </defs>
          <rect x="13" y="27" width="12" height="5.5" rx="2.75" fill={`url(#${uid}-sl-pink)`} />
          <rect x="19.5" y="13" width="5.5" height="12" rx="2.75" fill={`url(#${uid}-sl-pink)`} />
          <rect x="27" y="13" width="5.5" height="12" rx="2.75" fill={`url(#${uid}-sl-blue)`} />
          <rect x="35" y="19.5" width="12" height="5.5" rx="2.75" fill={`url(#${uid}-sl-blue)`} />
          <rect x="39" y="27" width="12" height="5.5" rx="2.75" fill={`url(#${uid}-sl-green)`} />
          <rect x="39" y="35" width="5.5" height="12" rx="2.75" fill={`url(#${uid}-sl-green)`} />
          <rect x="27" y="39" width="5.5" height="12" rx="2.75" fill={`url(#${uid}-sl-gold)`} />
          <rect x="17" y="39" width="12" height="5.5" rx="2.75" fill={`url(#${uid}-sl-gold)`} />
        </svg>
      );

    case 'teams':
      return (
        <svg viewBox="0 0 64 64" className={cls} style={style} aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-tm-grad`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#8992FF" />
              <stop offset="52%" stopColor="#5861D6" />
              <stop offset="100%" stopColor="#2F3696" />
            </linearGradient>
            <linearGradient id={`${uid}-tm-front`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#636CEB" />
              <stop offset="100%" stopColor="#2D3494" />
            </linearGradient>
          </defs>
          <circle cx="43" cy="21" r="5" fill="#8B93F5" />
          <rect x="37" y="28" width="13" height="17" rx="4" fill="#7079E8" />
          <circle cx="29" cy="19" r="6.5" fill="#6F78EC" />
          <rect x="18" y="27" width="22" height="21" rx="5" fill={`url(#${uid}-tm-grad)`} />
          {!isExtrusionLayer && (
            <rect x="12" y="22.5" width="18" height="18" rx="4" fill="#1C2066" opacity="0.38" />
          )}
          <rect x="11" y="21" width="18" height="18" rx="4" fill={`url(#${uid}-tm-front)`} />
          {!isExtrusionLayer && (
            <>
              <rect
                x="11.7"
                y="21.7"
                width="16.6"
                height="16.6"
                rx="3.3"
                fill="none"
                stroke="#FFFFFF"
                strokeOpacity="0.4"
                strokeWidth="1.2"
              />
              <path d="M16 27H24V29.5H21.3V36H18.7V29.5H16V27Z" fill="#1B2066" opacity="0.45" />
            </>
          )}
          <path d="M16 26H24V28.5H21.3V35H18.7V28.5H16V26Z" fill="#FFFFFF" />
        </svg>
      );

    case 'trello':
      return (
        <svg viewBox="0 0 64 64" className={cls} style={style} aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-tr-grad`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#46B8FF" />
              <stop offset="48%" stopColor="#0E7BC4" />
              <stop offset="100%" stopColor="#004473" />
            </linearGradient>
            <linearGradient id={`${uid}-tr-gloss`} x1="0" y1="0" x2="0.35" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.32" />
              <stop offset="52%" stopColor="#FFFFFF" stopOpacity="0" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0.18" />
            </linearGradient>
          </defs>
          <rect x="10" y="10" width="44" height="44" rx="9.5" fill={`url(#${uid}-tr-grad)`} />
          {!isExtrusionLayer && (
            <>
              <rect x="10" y="10" width="44" height="44" rx="9.5" fill={`url(#${uid}-tr-gloss)`} />
              <rect
                x="11"
                y="11"
                width="42"
                height="42"
                rx="8.5"
                fill="none"
                stroke="#FFFFFF"
                strokeOpacity="0.42"
                strokeWidth="1.5"
              />
              <rect x="18" y="19.3" width="11" height="26" rx="2.5" fill="#002B4D" opacity="0.38" />
              <rect x="35" y="19.3" width="11" height="16" rx="2.5" fill="#002B4D" opacity="0.38" />
            </>
          )}
          <rect x="18" y="18" width="11" height="26" rx="2.5" fill="#FFFFFF" />
          <rect x="35" y="18" width="11" height="16" rx="2.5" fill="#FFFFFF" />
        </svg>
      );

    case 'workspace':
      return (
        <svg viewBox="0 0 64 64" className={cls} style={style} aria-hidden="true">
          <defs>
            <radialGradient id={`${uid}-ws-sphere`} cx="32%" cy="28%" r="74%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="68%" stopColor="#EBEEF2" />
              <stop offset="100%" stopColor="#C4CBD4" />
            </radialGradient>
          </defs>
          <circle cx="32" cy="32" r="21" fill={`url(#${uid}-ws-sphere)`} />
          {!isExtrusionLayer && (
            <circle cx="32" cy="32" r="20.2" fill="none" stroke="#FFFFFF" strokeOpacity="0.9" strokeWidth="1.5" />
          )}
          <path
            d="M44 32.5C44 31.6 43.9 30.8 43.8 30H32V35H38.8C38.5 36.6 37.6 37.9 36.2 38.8V42H40.3C42.7 39.8 44 36.5 44 32.5Z"
            fill="#4285F4"
          />
          <path
            d="M32 44.5C35.4 44.5 38.2 43.4 40.3 41.5L36.2 38.3C35.1 39.1 33.7 39.5 32 39.5C28.7 39.5 25.9 37.3 24.9 34.3H20.7V37.6C22.8 41.7 27.1 44.5 32 44.5Z"
            fill="#34A853"
          />
          <path
            d="M24.9 34.3C24.6 33.5 24.5 32.8 24.5 32C24.5 31.2 24.6 30.5 24.9 29.7V26.4H20.7C19.9 28.1 19.5 30 19.5 32C19.5 34 19.9 35.9 20.7 37.6L24.9 34.3Z"
            fill="#FBBC05"
          />
          <path
            d="M32 24.5C33.8 24.5 35.5 25.1 36.8 26.4L40.4 22.8C38.2 20.8 35.4 19.5 32 19.5C27.1 19.5 22.8 22.3 20.7 26.4L24.9 29.7C25.9 26.7 28.7 24.5 32 24.5Z"
            fill="#EA4335"
          />
        </svg>
      );
  }
}
