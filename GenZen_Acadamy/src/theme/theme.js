import { createTheme, responsiveFontSizes } from '@mui/material/styles';

// ── Brand palette ──────────────────────────────────────────
export const brandColors = {
    deepNavy: '#0A1F5C',
    royalBlue: '#2563EB',
    skyBlue: '#3B9AE1',
    vividOrange: '#F97316',
    goldenYellow: '#FBBF24',
    magenta: '#D6249F',
    purple: '#7C3AED',
};

// ── Signature gradient ─────────────────────────────────────
export const genzenGradient =
    'linear-gradient(135deg, #0A1F5C 0%, #2563EB 25%, #7C3AED 50%, #D6249F 70%, #F97316 87%, #FBBF24 100%)';

export const genzenGradientAngle = (angle = 135) =>
    `linear-gradient(${angle}deg, #0A1F5C 0%, #2563EB 25%, #7C3AED 50%, #D6249F 70%, #F97316 87%, #FBBF24 100%)`;

// ── Shared overrides ───────────────────────────────────────
const sharedTypography = {
    fontFamily: "'Outfit', 'Inter', sans-serif",
    h1: { fontWeight: 800 },
    h2: { fontWeight: 700 },
    h3: { fontWeight: 700 },
    h4: { fontWeight: 600 },
    h5: { fontWeight: 600 },
    h6: { fontWeight: 600 },
    button: { fontWeight: 600, textTransform: 'none' },
};

const sharedShape = { borderRadius: 12 };

// ── Light Theme ────────────────────────────────────────────
const lightThemeBase = createTheme({
    palette: {
        mode: 'light',
        primary: {
            main: brandColors.royalBlue,
            dark: brandColors.deepNavy,
            light: brandColors.skyBlue,
            contrastText: '#ffffff',
        },
        secondary: {
            main: brandColors.vividOrange,
            light: brandColors.goldenYellow,
            contrastText: '#ffffff',
        },
        accent: {
            purple: brandColors.purple,
            magenta: brandColors.magenta,
        },
        background: {
            default: '#F8FAFF',
            paper: '#ffffff',
        },
        text: {
            primary: '#0D1B2A',
            secondary: '#4A5568',
        },
        divider: 'rgba(37, 99, 235, 0.15)',
    },
    typography: sharedTypography,
    shape: sharedShape,
    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    borderRadius: 50,
                    paddingLeft: 28,
                    paddingRight: 28,
                    paddingTop: 10,
                    paddingBottom: 10,
                    fontSize: '0.95rem',
                },
            },
        },
        MuiCard: {
            styleOverrides: {
                root: {
                    borderRadius: 16,
                    boxShadow: '0 4px 24px rgba(37,99,235,0.08)',
                },
            },
        },
        MuiChip: {
            styleOverrides: {
                root: { borderRadius: 8 },
            },
        },
    },
});

export const lightTheme = responsiveFontSizes(lightThemeBase);

// ── Dark Theme ─────────────────────────────────────────────
const darkThemeBase = createTheme({
    palette: {
        mode: 'dark',
        primary: {
            main: brandColors.skyBlue,
            dark: brandColors.royalBlue,
            light: '#60B4F5',
            contrastText: '#ffffff',
        },
        secondary: {
            main: brandColors.vividOrange,
            light: brandColors.goldenYellow,
            contrastText: '#ffffff',
        },
        accent: {
            purple: brandColors.purple,
            magenta: brandColors.magenta,
        },
        background: {
            default: '#060D1E',
            paper: '#0D1B30',
        },
        text: {
            primary: '#E8F0FE',
            secondary: '#94A3B8',
        },
        divider: 'rgba(59,154,225,0.2)',
    },
    typography: sharedTypography,
    shape: sharedShape,
    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    borderRadius: 50,
                    paddingLeft: 28,
                    paddingRight: 28,
                    paddingTop: 10,
                    paddingBottom: 10,
                    fontSize: '0.95rem',
                },
            },
        },
        MuiCard: {
            styleOverrides: {
                root: {
                    borderRadius: 16,
                    background: '#0D1B30',
                    boxShadow: '0 4px 24px rgba(0,0,0,0.4)',
                    border: '1px solid rgba(59,154,225,0.15)',
                },
            },
        },
        MuiPaper: {
            styleOverrides: {
                root: { backgroundImage: 'none' },
            },
        },
        MuiChip: {
            styleOverrides: {
                root: { borderRadius: 8 },
            },
        },
    },
});

export const darkTheme = responsiveFontSizes(darkThemeBase);
