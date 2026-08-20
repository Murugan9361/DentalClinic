import { useState } from 'react';
import {
    Box, Typography, Chip, Avatar, Tabs, Tab,
    useTheme, Container,
} from '@mui/material';
import VerifiedIcon from '@mui/icons-material/Verified';
import FormatQuoteIcon from '@mui/icons-material/FormatQuote';
import { motion, AnimatePresence } from 'framer-motion';
import reviews from '../data/reviews';

const tabFilters = [
    { label: 'All', value: 'all' },
    { label: 'Full Stack', value: 'fsd' },
    { label: 'Data Science', value: 'ds' },
    { label: 'Data Analytics', value: 'da' },
    { label: 'Testing', value: 'qa' },
];

/* ── Glowing Star Rating ────────────────────────────── */
const StarRating = ({ rating }) => (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.25 }}>
        {[1, 2, 3, 4, 5].map((s) => (
            <Box
                key={s}
                component="span"
                sx={{
                    fontSize: '1rem',
                    lineHeight: 1,
                    color: s <= rating ? '#FBBF24' : 'rgba(251,191,36,0.2)',
                    filter: s <= rating ? 'drop-shadow(0 0 5px rgba(251,191,36,0.7))' : 'none',
                    transition: 'all 0.2s',
                }}
            >
                ★
            </Box>
        ))}
        <Typography sx={{ ml: 0.6, fontWeight: 800, color: '#FBBF24', fontSize: '0.75rem' }}>
            {rating}.0
        </Typography>
    </Box>
);

/* ── Single Review Card ─────────────────────────────── */
const ReviewCard = ({ review }) => {
    const theme = useTheme();
    const isDark = theme.palette.mode === 'dark';

    return (
        <Box
            sx={{
                width: 320,
                flexShrink: 0,
                borderRadius: '20px',
                overflow: 'hidden',
                position: 'relative',
                background: isDark
                    ? 'linear-gradient(145deg, rgba(13,27,48,0.95), rgba(6,13,30,0.98))'
                    : '#ffffff',
                border: `1px solid ${isDark ? 'rgba(255,255,255,0.07)' : 'rgba(37,99,235,0.1)'}`,
                boxShadow: isDark
                    ? '0 16px 40px rgba(0,0,0,0.45)'
                    : '0 8px 28px rgba(37,99,235,0.08)',
                transition: 'all 0.35s ease',
                '&:hover': {
                    transform: 'translateY(-6px) scale(1.015)',
                    boxShadow: isDark
                        ? `0 28px 55px rgba(0,0,0,0.55), 0 0 0 1px ${review.avatarColor}50`
                        : `0 18px 45px rgba(37,99,235,0.18)`,
                    borderColor: `${review.avatarColor}60`,
                },
            }}
        >
            {/* Colored top bar */}
            <Box sx={{ height: 3.5, background: `linear-gradient(90deg, ${review.avatarColor}, ${review.avatarColor}60)` }} />

            {/* Big quote watermark */}
            <FormatQuoteIcon
                sx={{
                    position: 'absolute',
                    top: 14,
                    right: 14,
                    fontSize: 60,
                    color: review.avatarColor,
                    opacity: 0.07,
                    pointerEvents: 'none',
                }}
            />

            <Box sx={{ p: 2.5, display: 'flex', flexDirection: 'column', gap: 1.8 }}>
                {/* Star rating — top */}
                <StarRating rating={review.rating} />

                {/* Review text */}
                <Typography
                    variant="body2"
                    sx={{
                        color: isDark ? 'rgba(255,255,255,0.8)' : 'rgba(15,30,60,0.78)',
                        lineHeight: 1.72,
                        fontSize: '0.84rem',
                        fontStyle: 'italic',
                        display: '-webkit-box',
                        WebkitLineClamp: 4,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                    }}
                >
                    "{review.review}"
                </Typography>

                {/* Divider */}
                <Box sx={{ height: 1, background: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(37,99,235,0.07)' }} />

                {/* Author row */}
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.2 }}>
                    <Avatar
                        sx={{
                            bgcolor: review.avatarColor,
                            fontWeight: 800,
                            width: 40,
                            height: 40,
                            fontSize: '0.82rem',
                            flexShrink: 0,
                            boxShadow: `0 4px 12px ${review.avatarColor}45`,
                        }}
                    >
                        {review.avatar}
                    </Avatar>
                    <Box sx={{ flex: 1, minWidth: 0 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.4 }}>
                            <Typography
                                fontWeight={800}
                                fontSize="0.88rem"
                                sx={{ color: isDark ? '#fff' : '#0A1F5C' }}
                                noWrap
                            >
                                {review.name}
                            </Typography>
                            <VerifiedIcon sx={{ fontSize: 13, color: '#2563EB', flexShrink: 0 }} />
                        </Box>
                        <Typography
                            variant="caption"
                            sx={{ color: isDark ? 'rgba(255,255,255,0.45)' : 'rgba(0,0,0,0.42)', fontSize: '0.7rem' }}
                            noWrap
                            display="block"
                        >
                            {review.course}
                        </Typography>
                    </Box>
                    {review.company && (
                        <Chip
                            label={review.company}
                            size="small"
                            sx={{
                                flexShrink: 0,
                                fontSize: '0.63rem',
                                fontWeight: 700,
                                height: 20,
                                background: `${review.avatarColor}18`,
                                color: review.avatarColor,
                                border: `1px solid ${review.avatarColor}35`,
                            }}
                        />
                    )}
                </Box>
            </Box>
        </Box>
    );
};

/* ── Infinite marquee track ─────────────────────────── */
const MarqueeRow = ({ items, direction = 'left', speed = 30 }) => {
    // duplicate for seamless loop
    const doubled = [...items, ...items];
    const totalWidth = items.length * 340; // card width 320 + gap 20

    return (
        <Box sx={{ overflow: 'hidden', width: '100%', position: 'relative' }}>
            {/* Fade masks */}
            <Box
                sx={{
                    position: 'absolute', top: 0, left: 0, bottom: 0, width: 120, zIndex: 2,
                    background: 'linear-gradient(to right, var(--fade-color, #F8FAFF), transparent)',
                    pointerEvents: 'none',
                }}
            />
            <Box
                sx={{
                    position: 'absolute', top: 0, right: 0, bottom: 0, width: 120, zIndex: 2,
                    background: 'linear-gradient(to left, var(--fade-color, #F8FAFF), transparent)',
                    pointerEvents: 'none',
                }}
            />

            <Box
                component={motion.div}
                animate={{ x: direction === 'left' ? [-totalWidth, 0] : [0, -totalWidth] }}
                transition={{ duration: speed, repeat: Infinity, ease: 'linear' }}
                sx={{
                    display: 'flex',
                    gap: '20px',
                    width: 'max-content',
                    py: 1.5,
                    '&:hover': { animationPlayState: 'paused' },
                }}
            >
                {doubled.map((review, i) => (
                    <ReviewCard key={`${review.id}-${i}`} review={review} />
                ))}
            </Box>
        </Box>
    );
};

/* ── Main Section ───────────────────────────────────── */
const ReviewsSection = () => {
    const [activeTab, setActiveTab] = useState('all');
    const theme = useTheme();
    const isDark = theme.palette.mode === 'dark';

    const filtered = activeTab === 'all' ? reviews : reviews.filter((r) => r.courseId === activeTab);

    const row1 = filtered.filter((_, i) => i % 2 === 0);
    const row2 = filtered.filter((_, i) => i % 2 !== 0);

    const avgRating = (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1);

    const fadeBg = isDark ? '#060D1E' : '#F8FAFF';

    return (
        <Box
            sx={{
                py: { xs: 8, md: 12 },
                background: isDark
                    ? 'linear-gradient(180deg, #060D1E 0%, #0A1430 100%)'
                    : 'linear-gradient(180deg, #F8FAFF 0%, #EEF4FF 100%)',
                position: 'relative',
                overflow: 'hidden',
                '--fade-color': fadeBg,
            }}
        >
            {/* Ambient glow blobs */}
            <Box sx={{ position: 'absolute', top: '10%', right: '-8%', width: 450, height: 450, borderRadius: '50%', background: 'radial-gradient(circle, rgba(124,58,237,0.09) 0%, transparent 70%)', filter: 'blur(60px)', pointerEvents: 'none' }} />
            <Box sx={{ position: 'absolute', bottom: '5%', left: '-8%', width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(37,99,235,0.08) 0%, transparent 70%)', filter: 'blur(60px)', pointerEvents: 'none' }} />

            <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 1, px: { xs: 2, sm: 3, md: 5 } }}>

                {/* ── Header ── */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <Box sx={{ textAlign: 'center', mb: 5 }}>
                        <Chip
                            label="⭐ Student Success Stories"
                            sx={{
                                background: isDark ? 'rgba(251,191,36,0.12)' : 'rgba(251,191,36,0.15)',
                                color: '#FBBF24',
                                fontWeight: 700,
                                mb: 2,
                                px: 1.5,
                                fontSize: '0.82rem',
                                border: '1px solid rgba(251,191,36,0.35)',
                                boxShadow: '0 0 18px rgba(251,191,36,0.15)',
                            }}
                        />
                        <Typography
                            variant="h2"
                            fontWeight={900}
                            gutterBottom
                            sx={{
                                fontSize: { xs: '2rem', sm: '2.5rem', md: '2.9rem' },
                                color: isDark ? '#ffffff' : '#0A1F5C',
                                letterSpacing: '-0.02em',
                            }}
                        >
                            What Our Students Say
                        </Typography>
                        <Typography
                            variant="h6"
                            sx={{
                                color: isDark ? 'rgba(255,255,255,0.62)' : 'rgba(15,30,60,0.6)',
                                maxWidth: 560,
                                mx: 'auto',
                                fontWeight: 400,
                                fontSize: '1rem',
                                lineHeight: 1.6,
                            }}
                        >
                            Real stories, real results — from students who launched their tech careers at GenZen Academy
                        </Typography>

                        {/* Aggregate rating pill */}
                        <Box
                            sx={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: 1.5,
                                mt: 2.5,
                                px: 3,
                                py: 1.1,
                                borderRadius: '50px',
                                background: isDark ? 'rgba(251,191,36,0.1)' : 'rgba(251,191,36,0.12)',
                                border: '1px solid rgba(251,191,36,0.3)',
                            }}
                        >
                            <StarRating rating={5} />
                            <Box sx={{ width: 1, height: 18, background: 'rgba(251,191,36,0.3)' }} />
                            <Typography variant="body2" sx={{ fontWeight: 700, color: isDark ? 'rgba(255,255,255,0.8)' : '#0A1F5C', fontSize: '0.84rem' }}>
                                {avgRating}/5 · {reviews.length} Verified Reviews
                            </Typography>
                        </Box>
                    </Box>
                </motion.div>

                {/* ── Filter Tabs ── */}
                <Box sx={{ display: 'flex', justifyContent: 'center', mb: 6 }}>
                    <Tabs
                        value={activeTab}
                        onChange={(_, v) => setActiveTab(v)}
                        variant="scrollable"
                        scrollButtons="auto"
                        sx={{
                            background: isDark ? 'rgba(255,255,255,0.04)' : 'rgba(37,99,235,0.06)',
                            borderRadius: '50px',
                            px: 0.8,
                            py: 0.4,
                            border: isDark ? '1px solid rgba(255,255,255,0.07)' : '1px solid rgba(37,99,235,0.1)',
                            '& .MuiTabs-indicator': {
                                background: 'linear-gradient(90deg, #2563EB, #7C3AED)',
                                height: '100%',
                                borderRadius: '50px',
                                zIndex: 0,
                            },
                            '& .MuiTab-root': {
                                fontWeight: 600,
                                textTransform: 'none',
                                fontSize: '0.86rem',
                                borderRadius: '50px',
                                zIndex: 1,
                                minHeight: 36,
                                color: isDark ? 'rgba(255,255,255,0.55)' : 'rgba(15,30,60,0.55)',
                                transition: 'color 0.2s',
                            },
                            '& .Mui-selected': { color: '#fff !important', fontWeight: '700 !important' },
                        }}
                    >
                        {tabFilters.map((tab) => (
                            <Tab key={tab.value} label={tab.label} value={tab.value} disableRipple />
                        ))}
                    </Tabs>
                </Box>
            </Container>

            {/* ── Marquee Carousel (full bleed, outside container) ── */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.4 }}
                >
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
                        {row1.length > 0 && (
                            <MarqueeRow items={row1.length < 4 ? [...row1, ...row1, ...row1] : row1} direction="left" speed={row1.length * 8} />
                        )}
                        {row2.length > 0 && (
                            <MarqueeRow items={row2.length < 4 ? [...row2, ...row2, ...row2] : row2} direction="right" speed={row2.length * 10} />
                        )}
                    </Box>
                </motion.div>
            </AnimatePresence>

        </Box>
    );
};

export default ReviewsSection;
