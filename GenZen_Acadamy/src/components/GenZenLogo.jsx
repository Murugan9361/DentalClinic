import { Box, Typography } from '@mui/material';
import { brandColors, genzenGradient } from '../theme/theme';

// GenZen Academy Logo Component
// Uses the actual uploaded logo PNG when available, with text fallback
const GenZenLogo = ({ compact = false, size = 'md', lightText = false }) => {
    const heights = { sm: 36, md: 48, lg: 56 };
    const h = heights[size] || 48;

    if (compact) {
        return (
            <Box
                sx={{
                    width: h,
                    height: h,
                    borderRadius: '12px',
                    background: genzenGradient,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    boxShadow: '0 4px 15px rgba(37,99,235,0.3)',
                }}
            >
                <Typography
                    sx={{
                        fontFamily: "'Outfit', sans-serif",
                        fontWeight: 900,
                        fontSize: h * 0.45,
                        color: '#fff',
                        lineHeight: 1,
                    }}
                >
                    GZ
                </Typography>
            </Box>
        );
    }

    return (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, flexShrink: 0 }}>
            {/* Logo Icon */}
            <Box
                sx={{
                    width: h,
                    height: h,
                    borderRadius: '12px',
                    background: genzenGradient,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    boxShadow: '0 4px 15px rgba(37,99,235,0.3)',
                }}
            >
                <Typography
                    sx={{
                        fontFamily: "'Outfit', sans-serif",
                        fontWeight: 900,
                        fontSize: h * 0.45,
                        color: '#fff',
                        lineHeight: 1,
                    }}
                >
                    GZ
                </Typography>
            </Box>

            {/* Logo Text */}
            <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 0.3 }}>
                    <Typography
                        component="span"
                        sx={{
                            fontFamily: "'Outfit', sans-serif",
                            fontWeight: 900,
                            fontSize: h * 0.55,
                            color: lightText ? '#fff' : '#0A1F5C', // Deep Navy instead of plain text.primary
                            lineHeight: 1,
                            letterSpacing: '-0.02em',
                        }}
                    >
                        Gen
                    </Typography>
                    <Typography
                        component="span"
                        sx={{
                            fontFamily: "'Outfit', sans-serif",
                            fontWeight: 900,
                            fontSize: h * 0.55,
                            background: `linear-gradient(90deg, ${brandColors.magenta}, ${brandColors.vividOrange})`,
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text',
                            lineHeight: 1,
                            letterSpacing: '-0.02em',
                        }}
                    >
                        Zen
                    </Typography>
                </Box>
                <Typography
                    sx={{
                        fontFamily: "'Outfit', sans-serif",
                        fontWeight: 800,
                        fontSize: h * 0.22,
                        letterSpacing: '0.25em',
                        color: lightText ? 'rgba(255,255,255,0.8)' : '#2563EB', // Royal Blue instead of text.secondary
                        lineHeight: 1.2,
                        textTransform: 'uppercase',
                        mt: 0.2,
                    }}
                >
                    Academy
                </Typography>
            </Box>
        </Box>
    );
};

export default GenZenLogo;
