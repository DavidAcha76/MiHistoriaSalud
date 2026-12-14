/** Superficies azul noche, acentos verde agua y texto de alto contraste. */
export const colors = {
  primary: '#62E5CC',
  primaryDark: '#329F9C',
  primarySoft: '#103B40',
  accent: '#90D4FF',
  accentSoft: '#163653',
  background: '#0A1624',
  backgroundDeep: '#07121E',
  surface: '#102235',
  surfaceRaised: '#14283B',
  surfaceHover: '#193148',
  text: '#F4F8FF',
  muted: '#A9BDCF',
  border: '#415973',
  borderSoft: '#253B51',
  inputBorder: '#617E96',
  danger: '#FFADB5',
  dangerSoft: '#442B36',
  warning: '#F2D391',
  warningSoft: '#3D3527',
  success: '#93DFC0',
  ai: '#B7C9F4',
  aiSoft: '#29384D'
};

/** Degradados de la marca: verde agua hacia azul cielo, como el logotipo. */
export const gradients = {
  primary: 'linear-gradient(105deg, #60EAC8 0%, #63DEDA 55%, #76D5F5 100%)',
  danger: 'linear-gradient(135deg, #FFC0C6 0%, #FFADB5 100%)',
  hero: 'linear-gradient(115deg, #123D43 0%, #113846 52%, #163559 100%)',
  ai: 'linear-gradient(135deg, #2E3F5B 0%, #273752 55%, #1F3448 100%)',
  warning: 'linear-gradient(135deg, #443A27 0%, #3A3427 100%)',
  primaryTile: 'linear-gradient(135deg, #1F4E4D 0%, #183D40 100%)',
  accentTile: 'linear-gradient(135deg, #264660 0%, #20394D 100%)',
  aiTile: 'linear-gradient(135deg, #34456A 0%, #29384D 100%)',
  warningTile: 'linear-gradient(135deg, #4A3F2A 0%, #3D3527 100%)',
  avatar: 'linear-gradient(135deg, #79DDCA 0%, #A5D5F4 100%)',
  ambient: 'radial-gradient(ellipse at 10% 0%, rgba(44, 187, 174, 0.09), transparent 58%), radial-gradient(ellipse at 95% 0%, rgba(82, 146, 231, 0.08), transparent 54%)'
};

export const shadows = {
  card: '0px 14px 34px -20px rgba(0, 0, 0, 0.75)',
  raised: '0px 22px 48px -22px rgba(0, 0, 0, 0.85)',
  primary: '0px 10px 24px -12px rgba(78, 221, 203, 0.48)',
  focus: '0px 0px 0px 4px rgba(98, 229, 204, 0.14)'
};

export const fonts = {
  regular: 'Manrope_400Regular',
  medium: 'Manrope_500Medium',
  semibold: 'Manrope_600SemiBold',
  bold: 'Manrope_700Bold'
} as const;
