import { useState } from 'react';
import { Box, Container, Typography, Paper, Button, Chip, useTheme } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import LanguageIcon from '@mui/icons-material/Language';
import courses from '../data/courses';
import EnquiryDialog from '../components/EnquiryDialog';
import { genzenGradient } from '../theme/theme';

const courseBanners = {
    'full-stack-development': '/course_fsd.png',
    'data-science': '/course_ds.png',
    'data-analytics': '/course_da.png',
    'software-testing': '/course_qa.png',
};

const courseLanguages = {
    'full-stack-development': 'Tamil, English & Hindi',
    'data-science': 'Tamil, English & Hindi',
    'data-analytics': 'Tamil, English, Hindi & Telugu',
    'software-testing': 'Tamil, English & Hindi',
};

const courseColors = {
    'full-stack-development': '#3B9AE1',
    'data-science': '#7C3AED',
    'data-analytics': '#F97316',
    'software-testing': '#10B981',
};

const CoursesPage = () => {
    const theme = useTheme();
    const isDark = theme.palette.mode === 'dark';
    const navigate = useNavigate();
    const [demoOpen, setDemoOpen] = useState(false);
    const [selectedCourseTitle, setSelectedCourseTitle] = useState('');

    const handleOpenSyllabus = (courseTitle) => {
        setSelectedCourseTitle(courseTitle);
        setDemoOpen(true);
    };

    return (
        <Box
            sx={{
                overflowX: 'hidden',
                minHeight: '100vh',
                pt: { xs: 10, sm: 12, md: 13 },
                pb: 10,
                background: isDark
                    ? 'linear-gradient(135deg, #060D1E 0%, #0A1535 40%, #0D1B30 70%, #060D1E 100%)'
                    : 'linear-gradient(135deg, #F0F4FF 0%, #EFF6FF 50%, #F5F0FF 100%)',
                position: 'relative',
            }}
        >
            {/* Dot grid overlay */}
            <Box sx={{
                position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0,
                backgroundImage: isDark
                    ? 'radial-gradient(circle, rgba(59,154,225,0.14) 1px, transparent 1px)'
                    : 'radial-gradient(circle, rgba(37,99,235,0.08) 1px, transparent 1px)',
                backgroundSize: '28px 28px',
                opacity: 0.6,
            }} />
            {/* Glow orbs */}
            <Box sx={{ position: 'fixed', top: '8%', left: '4%', width: 400, height: 400, borderRadius: '50%', background: isDark ? 'radial-gradient(circle, rgba(59,154,225,0.1) 0%, transparent 70%)' : 'radial-gradient(circle, rgba(59,154,225,0.07) 0%, transparent 70%)', filter: 'blur(80px)', pointerEvents: 'none', zIndex: 0 }} />
            <Box sx={{ position: 'fixed', bottom: '8%', right: '4%', width: 350, height: 350, borderRadius: '50%', background: isDark ? 'radial-gradient(circle, rgba(124,58,237,0.1) 0%, transparent 70%)' : 'radial-gradient(circle, rgba(124,58,237,0.06) 0%, transparent 70%)', filter: 'blur(80px)', pointerEvents: 'none', zIndex: 0 }} />

            <Box sx={{ position: 'relative', zIndex: 1 }}>
                {/* ── HEADER ── */}
                <Container maxWidth="md" sx={{ textAlign: 'center', mb: { xs: 4, md: 5 }, px: { xs: 2, sm: 3 } }}>
                    <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
                        {/* Badge chip */}
                        <Chip
                            label="🎓 Our Programs"
                            sx={{
                                background: isDark ? 'rgba(59,154,225,0.15)' : 'rgba(37,99,235,0.1)',
                                color: isDark ? '#3B9AE1' : '#2563EB',
                                fontWeight: 700,
                                mb: 2,
                                px: 2,
                                fontSize: '0.82rem',
                                border: isDark ? '1px solid rgba(59,154,225,0.35)' : '1px solid rgba(37,99,235,0.25)',
                                borderRadius: '50px',
                            }}
                        />

                        {/* Live dot + Heading */}
                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1.2, mb: 1.5, flexWrap: 'wrap' }}>
                            <Box sx={{
                                width: 10, height: 10, borderRadius: '50%', flexShrink: 0,
                                background: '#EF4444', boxShadow: '0 0 12px #EF4444',
                                animation: 'pulse 2s infinite',
                                '@keyframes pulse': { '0%,100%': { transform: 'scale(0.95)', opacity: 0.8 }, '50%': { transform: 'scale(1.3)', opacity: 1 } },
                            }} />
                            <Typography
                                variant="h4"
                                fontWeight={800}
                                sx={{
                                    fontSize: { xs: '1.35rem', sm: '1.6rem', md: '1.85rem' },
                                    color: isDark ? '#ffffff' : '#0D1B2A',
                                    letterSpacing: '-0.02em',
                                    lineHeight: 1.25,
                                }}
                            >
                                Live Classes + Placement Guidance
                            </Typography>
                        </Box>

                        {/* Subtitle */}
                        <Typography
                            variant="body2"
                            sx={{
                                maxWidth: 560,
                                mx: 'auto',
                                fontSize: { xs: '0.88rem', md: '0.95rem' },
                                lineHeight: 1.7,
                                color: isDark ? 'rgba(255,255,255,0.55)' : 'rgba(13,27,42,0.6)',
                            }}
                        >
                            GenZen Academy offers one of the industry's leading Project Based Career Programs
                            that promises Placement Guidance on completing the program.
                        </Typography>
                    </motion.div>
                </Container>

                {/* ── COURSES ROW: all 4 on one line, centered ── */}
                <Container maxWidth="xl" sx={{ px: { xs: 2, sm: 3, md: 5 }, mx: 'auto' }}>
                    <Box sx={{ display: 'flex', flexWrap: { xs: 'wrap', md: 'nowrap' }, gap: { xs: 2, md: 3 }, justifyContent: 'center', alignItems: 'stretch' }}>
                        {courses.map((course, i) => {
                            const accentColor = courseColors[course.id] || '#3B9AE1';
                            return (
                                <Box key={course.id} sx={{ flex: '1 1 0', minWidth: { xs: 'calc(50% - 8px)', md: 200 }, maxWidth: { md: 310 }, display: 'flex' }}>
                                    <motion.div
                                        initial={{ opacity: 0, y: 28 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.45, delay: i * 0.1 }}
                                        whileHover={{ y: -6 }}
                                        style={{ width: '100%', display: 'flex' }}
                                    >
                                        <Paper
                                            elevation={0}
                                            sx={{
                                                width: '100%',
                                                borderRadius: '18px',
                                                overflow: 'hidden',
                                                background: isDark
                                                    ? 'linear-gradient(160deg, rgba(13,27,48,0.94) 0%, rgba(6,13,30,0.98) 100%)'
                                                    : '#ffffff',
                                                border: isDark
                                                    ? '1px solid rgba(255,255,255,0.07)'
                                                    : `1px solid rgba(0,0,0,0.08)`,
                                                display: 'flex',
                                                flexDirection: 'column',
                                                boxShadow: isDark
                                                    ? '0 8px 30px rgba(0,0,0,0.45)'
                                                    : '0 4px 20px rgba(0,0,0,0.08)',
                                                transition: 'all 0.35s cubic-bezier(0.4,0,0.2,1)',
                                                '&:hover': {
                                                    borderColor: `${accentColor}55`,
                                                    boxShadow: isDark
                                                        ? `0 18px 50px rgba(0,0,0,0.55), 0 0 0 1px ${accentColor}30`
                                                        : `0 12px 35px rgba(0,0,0,0.14), 0 0 0 1px ${accentColor}40`,
                                                },
                                            }}
                                        >
                                            {/* Accent top bar */}
                                            <Box sx={{ height: 3, background: `linear-gradient(90deg, ${accentColor}, ${accentColor}70)` }} />

                                            {/* Image */}
                                            <Box sx={{
                                                width: '100%',
                                                height: { xs: 180, sm: 165, md: 172 },
                                                overflow: 'hidden',
                                                background: isDark ? '#060D1E' : '#f0f4f8',
                                            }}>
                                                <Box
                                                    component="img"
                                                    src={courseBanners[course.id] || '/course_fsd.png'}
                                                    alt={course.title}
                                                    sx={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s', '&:hover': { transform: 'scale(1.06)' } }}
                                                />
                                            </Box>

                                            {/* Content */}
                                            <Box sx={{ p: { xs: 2, md: 2.5 }, display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                                                <Typography
                                                    variant="subtitle1"
                                                    fontWeight={800}
                                                    sx={{
                                                        color: isDark ? '#ffffff' : '#0D1B2A',
                                                        fontSize: { xs: '0.95rem', md: '0.98rem' },
                                                        lineHeight: 1.4,
                                                        mb: 1.5,
                                                        minHeight: 44,
                                                        display: '-webkit-box',
                                                        WebkitLineClamp: 2,
                                                        WebkitBoxOrient: 'vertical',
                                                        overflow: 'hidden',
                                                    }}
                                                >
                                                    {course.title}
                                                </Typography>

                                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.7, mb: 2.5, mt: 'auto' }}>
                                                    <LanguageIcon sx={{ fontSize: 15, color: accentColor }} />
                                                    <Typography variant="caption" sx={{ fontSize: '0.78rem', fontWeight: 600, color: isDark ? 'rgba(255,255,255,0.55)' : 'rgba(0,0,0,0.5)' }}>
                                                        {courseLanguages[course.id] || 'Tamil, English & Hindi'}
                                                    </Typography>
                                                </Box>

                                                <Box sx={{ display: 'flex', gap: 1 }}>
                                                    <Button
                                                        fullWidth
                                                        variant="outlined"
                                                        onClick={() => handleOpenSyllabus(course.title)}
                                                        sx={{
                                                            borderColor: isDark ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.18)',
                                                            color: isDark ? 'rgba(255,255,255,0.8)' : '#374151',
                                                            fontWeight: 700,
                                                            borderRadius: '9px',
                                                            py: 0.9,
                                                            fontSize: '0.8rem',
                                                            textTransform: 'none',
                                                            '&:hover': { borderColor: accentColor, color: accentColor, background: `${accentColor}10` },
                                                            transition: 'all 0.22s',
                                                        }}
                                                    >
                                                        Syllabus
                                                    </Button>
                                                    <Button
                                                        fullWidth
                                                        variant="contained"
                                                        onClick={() => navigate(`/courses/${course.id}`)}
                                                        sx={{
                                                            background: `linear-gradient(135deg, ${accentColor}, ${accentColor}CC)`,
                                                            color: '#fff',
                                                            fontWeight: 800,
                                                            borderRadius: '9px',
                                                            py: 0.9,
                                                            fontSize: '0.8rem',
                                                            textTransform: 'none',
                                                            boxShadow: `0 3px 10px ${accentColor}40`,
                                                            '&:hover': { background: accentColor, boxShadow: `0 6px 18px ${accentColor}55`, transform: 'translateY(-1px)' },
                                                            transition: 'all 0.22s',
                                                        }}
                                                    >
                                                        Know More
                                                    </Button>
                                                </Box>
                                            </Box>
                                        </Paper>
                                    </motion.div>
                                </Box>
                            );
                        })}
                    </Box>
                </Container>
            </Box>

            <EnquiryDialog
                open={demoOpen}
                onClose={() => setDemoOpen(false)}
                title={`Download Syllabus & Demo — ${selectedCourseTitle}`}
            />
        </Box>
    );
};

export default CoursesPage;
