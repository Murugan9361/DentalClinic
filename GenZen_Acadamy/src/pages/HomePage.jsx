import { useState } from 'react';
import {
    Box, Container, Typography, Button, Grid, Paper, Chip,
    useTheme, Accordion, AccordionSummary, AccordionDetails
} from '@mui/material';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import SchoolIcon from '@mui/icons-material/School';
import WorkIcon from '@mui/icons-material/Work';
import GroupIcon from '@mui/icons-material/Group';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import LanguageIcon from '@mui/icons-material/Language';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import TimerIcon from '@mui/icons-material/Timer';

import ReviewsSection from '../components/ReviewsSection';
import EnquiryDialog from '../components/EnquiryDialog';
import courses from '../data/courses';
import { genzenGradient } from '../theme/theme';

const courseBanners = {
    'full-stack-development': '/course_fsd.png',
    'data-science': '/course_ds.png',
    'data-analytics': '/course_da.png',
    'software-testing': '/course_qa.png',
};

const courseLanguages = {
    'full-stack-development': 'Tamil & English',
    'data-science': 'Tamil & English',
    'data-analytics': 'Tamil, English & Telugu',
    'software-testing': 'Tamil & English',
};

// ── Particle dots background echoing logo motif ──────────────
const HeroParticles = () => {
    const particleColors = ['#2563EB', '#3B9AE1', '#7C3AED', '#D6249F', '#F97316', '#FBBF24'];
    const particles = Array.from({ length: 18 });

    return (
        <Box
            sx={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                overflow: 'hidden',
                pointerEvents: 'none',
                zIndex: 0,
            }}
        >
            {particles.map((_, i) => {
                const size = Math.floor(Math.random() * 10) + 6;
                const left = `${Math.floor(Math.random() * 95)}%`;
                const top = `${Math.floor(Math.random() * 85) + 5}%`;
                const color = particleColors[i % particleColors.length];
                const duration = Math.random() * 6 + 4;
                const delay = Math.random() * 3;

                return (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0.2, y: 0, scale: 0.8 }}
                        animate={{
                            opacity: [0.2, 0.8, 0.2],
                            y: [-15, 15, -15],
                            scale: [0.8, 1.2, 0.8],
                        }}
                        transition={{
                            duration,
                            repeat: Infinity,
                            delay,
                            ease: 'easeInOut',
                        }}
                        style={{
                            position: 'absolute',
                            left,
                            top,
                            width: size,
                            height: size,
                            borderRadius: '3px',
                            backgroundColor: color,
                            boxShadow: `0 0 10px ${color}`,
                        }}
                    />
                );
            })}
        </Box>
    );
};

// ── "Why GenZen" Features ──────────────────────────────────
const whyFeatures = [
    { image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=600&auto=format&fit=crop', title: 'Live Projects', desc: 'Build real-world web & data applications used by enterprise clients during training.' },
    { image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=600&auto=format&fit=crop', title: 'Expert Trainers', desc: 'Taught by 10+ years senior software architects & data engineering experts.' },
    { image: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=600&auto=format&fit=crop', title: 'Placement Assistance', desc: '360° dedicated career support until you successfully secure your dream role.' },
    { image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?q=80&w=600&auto=format&fit=crop', title: 'Resume & Interview Prep', desc: 'ATS-tailored resume engineering + 5+ rigorous technical mock interview rounds.' },
    { image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=600&auto=format&fit=crop', title: 'Certification', desc: 'Industry-recognized professional certificates accepted by top global MNCs.' },
    { image: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?q=80&w=600&auto=format&fit=crop', title: 'Flexible Batches', desc: 'Weekend, weekday, and live online batches structured for students and working pros.' },
];

// ── Placement partners ─────────────────────────────────────
const partners = ['Infosys', 'TCS', 'Wipro', 'ZOHO', 'HCL', 'Accenture', 'Deloitte', 'Cognizant', 'Capgemini', 'Amazon'];

// ── FAQ ────────────────────────────────────────────────────
const faqs = [
    { q: 'What are the fee payment options?', a: 'We offer flexible zero-cost EMI plans, early-bird scholarships, and installment options. Reach out to our admissions team for customized plans.' },
    { q: 'What is the eligibility criteria to join?', a: 'Graduates from any background (Engineering, Arts, Science, Commerce) can join. No prior programming knowledge is required for beginner cohorts.' },
    { q: 'Will I receive a course completion certificate?', a: 'Yes! You receive a GenZen Academy Master Certificate along with verified live project completion credentials for your portfolio.' },
    { q: 'What are the batch timings?', a: 'We offer morning (8:00 AM – 10:00 AM), evening (6:30 PM – 8:30 PM), and weekend intensive cohorts with live online & offline options.' },
    { q: 'Do you offer a free trial class?', a: 'Yes! You can reserve a free demo session to experience our interactive training methodology before enrolling.' },
];

const HomePage = () => {
    const theme = useTheme();
    const navigate = useNavigate();
    const [demoOpen, setDemoOpen] = useState(false);
    const [selectedCourseTitle, setSelectedCourseTitle] = useState('Career Program');
    const isDark = theme.palette.mode === 'dark';

    const handleOpenDemo = (title) => {
        setSelectedCourseTitle(title);
        setDemoOpen(true);
    };

    return (
        <Box sx={{ overflowX: 'hidden' }}>
            {/* ── HERO SECTION ───────────────────────────────────── */}
            <Box
                sx={{
                    minHeight: { xs: 'auto', md: '100vh' },
                    position: 'relative',
                    overflow: 'hidden',
                    display: 'flex',
                    alignItems: 'center',
                    backgroundImage: `linear-gradient(to right, rgba(6, 13, 30, 0.95) 0%, rgba(10, 31, 92, 0.85) 50%, rgba(6, 13, 30, 0.95) 100%), url('/hero-bg.png')`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundAttachment: 'fixed',
                    pt: { xs: 14, sm: 16, md: 18 },
                    pb: { xs: 8, md: 10 },
                }}
            >
                {/* Floating animated particles echoing logo dots */}
                <HeroParticles />

                {/* Ambient glow Orbs */}
                <Box
                    sx={{
                        position: 'absolute',
                        top: '15%',
                        right: '10%',
                        width: 400,
                        height: 400,
                        borderRadius: '50%',
                        background: 'radial-gradient(circle, rgba(124,58,237,0.25) 0%, transparent 70%)',
                        pointerEvents: 'none',
                        filter: 'blur(40px)',
                    }}
                />
                <Box
                    sx={{
                        position: 'absolute',
                        bottom: '10%',
                        left: '5%',
                        width: 350,
                        height: 350,
                        borderRadius: '50%',
                        background: 'radial-gradient(circle, rgba(249,115,22,0.2) 0%, transparent 70%)',
                        pointerEvents: 'none',
                        filter: 'blur(40px)',
                    }}
                />

                <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1, px: { xs: 2.5, sm: 3, md: 4 } }}>
                    {/* CENTERED FLEXBOX CONTAINER FOR ENTIRE HERO BLOCK */}
                    <Box
                        sx={{
                            display: 'flex',
                            flexDirection: { xs: 'column', md: 'row' },
                            alignItems: 'center',
                            justify: 'center',
                            gap: { xs: 4, md: 4, lg: 5 },
                            width: '100%',
                            mx: 'auto',
                        }}
                    >
                        {/* LEFT SIDE - TEXT CONTENT */}
                        <Box sx={{ width: { xs: '100%', md: '54%' }, maxWidth: { md: 560 } }}>
                            {/* Announcement Chip */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 0.1 }}
                            >
                                <Chip
                                    label="🚀 Enroll Now — Limited Seats Available"
                                    sx={{
                                        mb: 3,
                                        px: 1,
                                        py: 2.2,
                                        background: 'rgba(251,191,36,0.12)',
                                        color: '#FBBF24',
                                        border: '1px solid rgba(251,191,36,0.4)',
                                        fontWeight: 700,
                                        fontSize: '0.85rem',
                                        borderRadius: '50px',
                                        boxShadow: '0 0 18px rgba(251,191,36,0.25)',
                                    }}
                                />
                            </motion.div>

                            {/* Headline with individual colored brand words */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 0.2 }}
                            >
                                <Typography
                                    variant="h1"
                                    sx={{
                                        fontWeight: 900,
                                        fontSize: { xs: '2.3rem', sm: '3rem', md: '3.2rem', lg: '3.5rem' },
                                        lineHeight: 1.15,
                                        letterSpacing: '-0.02em',
                                        color: '#ffffff',
                                        mb: 2.5,
                                    }}
                                >
                                    Launch Your{' '}
                                    <Box
                                        component="span"
                                        sx={{
                                            background: 'linear-gradient(135deg, #2563EB 0%, #3B9AE1 100%)',
                                            WebkitBackgroundClip: 'text',
                                            WebkitTextFillColor: 'transparent',
                                        }}
                                    >
                                        Tech
                                    </Box>{' '}
                                    <Box
                                        component="span"
                                        sx={{
                                            background: 'linear-gradient(135deg, #7C3AED 0%, #D6249F 100%)',
                                            WebkitBackgroundClip: 'text',
                                            WebkitTextFillColor: 'transparent',
                                        }}
                                    >
                                        Career
                                    </Box>{' '}
                                    with{' '}
                                    <Box
                                        component="span"
                                        sx={{
                                            background: 'linear-gradient(135deg, #3B9AE1 0%, #7C3AED 100%)',
                                            WebkitBackgroundClip: 'text',
                                            WebkitTextFillColor: 'transparent',
                                        }}
                                    >
                                        GenZen
                                    </Box>{' '}
                                    <Box
                                        component="span"
                                        sx={{
                                            background: 'linear-gradient(135deg, #F97316 0%, #FBBF24 100%)',
                                            WebkitBackgroundClip: 'text',
                                            WebkitTextFillColor: 'transparent',
                                        }}
                                    >
                                        Academy
                                    </Box>
                                </Typography>
                            </motion.div>

                            {/* Subheadline */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 0.3 }}
                            >
                                <Typography
                                    variant="h5"
                                    sx={{
                                        color: 'rgba(255,255,255,0.85)',
                                        mb: 4,
                                        fontWeight: 500,
                                        lineHeight: 1.6,
                                        fontSize: { xs: '1.05rem', md: '1.15rem' },
                                    }}
                                >
                                    Empowering Future Tech Professionals — Learn. Build. Innovate.
                                </Typography>
                            </motion.div>

                            {/* Action Buttons */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 0.4 }}
                            >
                                <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', mb: 5 }}>
                                    <Button
                                        size="large"
                                        onClick={() => navigate('/courses')}
                                        sx={{
                                            background: genzenGradient,
                                            color: '#fff',
                                            fontWeight: 700,
                                            px: 4,
                                            py: 1.6,
                                            fontSize: '1rem',
                                            borderRadius: '50px',
                                            boxShadow: '0 6px 25px rgba(37,99,235,0.5)',
                                            '&:hover': {
                                                transform: 'translateY(-3px)',
                                                boxShadow: '0 10px 30px rgba(214,36,159,0.6)',
                                            },
                                            transition: 'all 0.3s',
                                            flex: { xs: '1 1 100%', sm: 'none' },
                                        }}
                                    >
                                        Explore Courses
                                    </Button>
                                    <Button
                                        size="large"
                                        variant="outlined"
                                        onClick={() => handleOpenDemo('Career Advisory')}
                                        sx={{
                                            color: '#ffffff',
                                            borderColor: 'rgba(255,255,255,0.4)',
                                            fontWeight: 700,
                                            px: 3.5,
                                            py: 1.6,
                                            fontSize: '1rem',
                                            borderRadius: '50px',
                                            backdropFilter: 'blur(8px)',
                                            '&:hover': {
                                                borderColor: '#ffffff',
                                                background: 'rgba(255,255,255,0.12)',
                                                transform: 'translateY(-2px)',
                                            },
                                            transition: 'all 0.3s',
                                            flex: { xs: '1 1 100%', sm: 'none' },
                                        }}
                                    >
                                        Talk to an Advisor
                                    </Button>
                                </Box>
                            </motion.div>

                            {/* Stats Strip */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 0.5 }}
                            >
                                <Grid container spacing={2}>
                                    {[
                                        { value: '1,500+', label: 'Students Trained', icon: SchoolIcon },
                                        { value: '88%', label: 'Placement Rate', icon: WorkIcon },
                                        { value: '80+', label: 'Hiring Partners', icon: GroupIcon },
                                        { value: '₹8.5L', label: 'Avg. Package', icon: TrendingUpIcon },
                                    ].map((stat, idx) => (
                                        <Grid item xs={6} sm={3} key={idx}>
                                            <Box
                                                sx={{
                                                    borderLeft: '3px solid rgba(59,154,225,0.5)',
                                                    pl: 1.5,
                                                }}
                                            >
                                                <Typography
                                                    variant="h5"
                                                    sx={{
                                                        color: '#ffffff',
                                                        fontWeight: 900,
                                                        fontSize: '1.35rem',
                                                        lineHeight: 1.1,
                                                    }}
                                                >
                                                    {stat.value}
                                                </Typography>
                                                <Typography
                                                    variant="caption"
                                                    sx={{
                                                        color: 'rgba(255,255,255,0.7)',
                                                        fontSize: '0.76rem',
                                                        fontWeight: 600,
                                                        display: 'block',
                                                        mt: 0.4,
                                                    }}
                                                >
                                                    {stat.label}
                                                </Typography>
                                            </Box>
                                        </Grid>
                                    ))}
                                </Grid>
                            </motion.div>
                        </Box>

                        {/* RIGHT SIDE - VISUAL DISPLAY CARD */}
                        <Box
                            sx={{
                                width: { xs: '100%', md: '42%' },
                                maxWidth: { md: 440 },
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'center',
                            }}
                        >
                            {/* Main Visual Card Container */}
                            <motion.div
                                initial={{ opacity: 0, x: 40, scale: 0.95 }}
                                animate={{ opacity: 1, x: 0, scale: 1 }}
                                transition={{ duration: 0.8, delay: 0.3 }}
                                style={{ width: '100%' }}
                            >
                                <Box
                                    sx={{
                                        position: 'relative',
                                        borderRadius: '24px',
                                        overflow: 'hidden',
                                        boxShadow: '0 30px 60px rgba(0,0,0,0.6)',
                                        border: '1px solid rgba(59,154,225,0.25)',
                                        background: '#0D1B30',
                                    }}
                                >
                                    <Box
                                        component="img"
                                        src="/placed-student.png"
                                        alt="GenZen Student Success"
                                        sx={{
                                            width: '100%',
                                            height: 'auto',
                                            maxHeight: 440,
                                            objectFit: 'cover',
                                            display: 'block',
                                        }}
                                    />

                                    {/* Floating Badge 1: Recently Placed */}
                                    <motion.div
                                        animate={{ y: [-5, 5, -5] }}
                                        transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
                                        style={{
                                            position: 'absolute',
                                            bottom: 20,
                                            left: 20,
                                            zIndex: 3,
                                        }}
                                    >
                                        <Box
                                            sx={{
                                                background: 'rgba(6, 13, 30, 0.85)',
                                                backdropFilter: 'blur(16px)',
                                                border: '1px solid rgba(59,154,225,0.3)',
                                                borderRadius: '16px',
                                                p: 1.5,
                                                pr: 2.5,
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: 1.5,
                                                boxShadow: '0 10px 25px rgba(0,0,0,0.3)',
                                            }}
                                        >
                                            <Box
                                                sx={{
                                                    width: 42,
                                                    height: 42,
                                                    borderRadius: '12px',
                                                    background: genzenGradient,
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                }}
                                            >
                                                <WorkIcon sx={{ color: '#fff', fontSize: 22 }} />
                                            </Box>
                                            <Box>
                                                <Typography
                                                    variant="caption"
                                                    sx={{
                                                        color: 'rgba(255,255,255,0.7)',
                                                        fontWeight: 600,
                                                        display: 'block',
                                                    }}
                                                >
                                                    Recently Placed
                                                </Typography>
                                                <Typography
                                                    variant="subtitle2"
                                                    sx={{
                                                        color: '#ffffff',
                                                        fontWeight: 800,
                                                        lineHeight: 1.2,
                                                    }}
                                                >
                                                    Top Tech MNC @ 8.5 LPA
                                                </Typography>
                                            </Box>
                                        </Box>
                                    </motion.div>

                                    {/* Floating Badge 2: Rating */}
                                    <motion.div
                                        animate={{ y: [5, -5, 5] }}
                                        transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut' }}
                                        style={{
                                            position: 'absolute',
                                            top: 20,
                                            right: 20,
                                            zIndex: 3,
                                        }}
                                    >
                                        <Box
                                            sx={{
                                                background: 'rgba(6, 13, 30, 0.85)',
                                                backdropFilter: 'blur(16px)',
                                                border: '1px solid rgba(251,191,36,0.4)',
                                                borderRadius: '50px',
                                                px: 2,
                                                py: 0.8,
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: 1,
                                                boxShadow: '0 8px 20px rgba(0,0,0,0.2)',
                                            }}
                                        >
                                            <Typography sx={{ fontSize: '1.1rem', lineHeight: 1 }}>⭐</Typography>
                                            <Typography
                                                variant="subtitle2"
                                                sx={{
                                                    color: '#ffffff',
                                                    fontWeight: 800,
                                                    fontSize: '0.88rem',
                                                }}
                                            >
                                                4.9/5 Rating
                                            </Typography>
                                        </Box>
                                    </motion.div>
                                </Box>
                            </motion.div>
                        </Box>
                    </Box>
                </Container>
            </Box>

            {/* ── PERFECTLY STRUCTURED & ALIGNED FLEXBOX COURSES SECTION ── */}
            <Box
                sx={{
                    py: { xs: 8, md: 10 },
                    background: isDark
                        ? 'linear-gradient(180deg, #060D1E 0%, #0D1B30 100%)'
                        : 'linear-gradient(180deg, #F8FAFF 0%, #EFF5FF 100%)',
                    borderTop: `1px solid ${isDark ? 'rgba(59,154,225,0.15)' : 'rgba(37,99,235,0.12)'}`,
                    borderBottom: `1px solid ${isDark ? 'rgba(59,154,225,0.15)' : 'rgba(37,99,235,0.12)'}`,
                }}
            >
                <Container maxWidth="xl" sx={{ px: { xs: 2, sm: 3, md: 5 } }}>
                    {/* Header */}
                    <Box sx={{ textAlign: 'center', mb: 5 }}>
                        <Chip
                            label="⚡ 100% Practical & Job-Guaranteed"
                            sx={{
                                background: isDark ? 'rgba(59,154,225,0.15)' : 'rgba(37,99,235,0.08)',
                                color: isDark ? '#3B9AE1' : '#2563EB',
                                fontWeight: 800,
                                mb: 1.5,
                                px: 1.5,
                                py: 0.4,
                                fontSize: '0.8rem',
                                border: `1px solid ${isDark ? 'rgba(59,154,225,0.3)' : 'rgba(37,99,235,0.2)'}`,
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
                            Industry-Driven Courses
                        </Typography>
                        <Typography
                            variant="h6"
                            color="text.secondary"
                            sx={{ maxWidth: 640, mx: 'auto', fontWeight: 400, fontSize: '1rem', lineHeight: 1.5 }}
                        >
                            Architected with senior tech leads, featuring live production projects & 100% placement support.
                        </Typography>
                    </Box>

                    {/* COMPACT FLEXBOX 4-CARD SHOWCASE CONTAINER */}
                    <Box
                        sx={{
                            display: 'flex',
                            flexDirection: 'row',
                            flexWrap: 'wrap',
                            justifyContent: 'center',
                            alignItems: 'stretch',
                            gap: 2.5,
                            width: '100%',
                        }}
                    >
                        {courses.map((course, i) => (
                            <Box
                                key={course.id}
                                sx={{
                                    flex: {
                                        xs: '1 1 100%',
                                        sm: '1 1 calc(50% - 20px)',
                                        lg: '1 1 calc(25% - 20px)',
                                    },
                                    maxWidth: {
                                        xs: '100%',
                                        sm: 'calc(50% - 10px)',
                                        lg: 'calc(25% - 15px)',
                                    },
                                    display: 'flex',
                                }}
                            >
                                <motion.div
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    whileHover={{ y: -6, scale: 1.015 }}
                                    transition={{ delay: i * 0.1, duration: 0.4 }}
                                    style={{ width: '100%', display: 'flex' }}
                                >
                                    <Paper
                                        elevation={0}
                                        sx={{
                                            width: '100%',
                                            borderRadius: '24px',
                                            overflow: 'hidden',
                                            background: 'linear-gradient(145deg, rgba(13, 27, 48, 0.9) 0%, rgba(6, 13, 30, 0.95) 100%)',
                                            backdropFilter: 'blur(20px)',
                                            border: '1px solid rgba(255, 255, 255, 0.08)',
                                            display: 'flex',
                                            flexDirection: 'column',
                                            boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
                                            transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                                            position: 'relative',
                                            '&:hover': {
                                                borderColor: course.badgeColor,
                                                boxShadow: `0 30px 60px ${course.badgeColor}30`,
                                                transform: 'translateY(-8px)',
                                            },
                                        }}
                                    >
                                        {/* Top Colored Accent Bar */}
                                        <Box
                                            sx={{
                                                height: 3.5,
                                                width: '100%',
                                                background: `linear-gradient(90deg, ${course.badgeColor}, #3B9AE1)`,
                                            }}
                                        />

                                        {/* ENHANCED COVER IMAGE HEIGHT: 175PX */}
                                        <Box
                                            sx={{
                                                position: 'relative',
                                                width: '100%',
                                                height: 175,
                                                overflow: 'hidden',
                                                background: '#060D1E',
                                            }}
                                        >
                                            <motion.img
                                                src={courseBanners[course.id] || '/course_fsd.png'}
                                                alt={course.title}
                                                whileHover={{ scale: 1.1 }}
                                                transition={{ duration: 0.4 }}
                                                style={{
                                                    width: '100%',
                                                    height: '100%',
                                                    objectFit: 'cover',
                                                    display: 'block',
                                                }}
                                            />

                                            {/* Gradient Overlay */}
                                            <Box
                                                sx={{
                                                    position: 'absolute',
                                                    top: 0,
                                                    left: 0,
                                                    right: 0,
                                                    bottom: 0,
                                                    background: 'linear-gradient(180deg, rgba(0,0,0,0.1) 0%, rgba(13,27,48,0.75) 100%)',
                                                    pointerEvents: 'none',
                                                }}
                                            />

                                            {/* Floating Top Badge */}
                                            <Chip
                                                label={course.badge}
                                                size="small"
                                                sx={{
                                                    position: 'absolute',
                                                    top: 12,
                                                    right: 12,
                                                    background: 'rgba(6, 13, 30, 0.88)',
                                                    backdropFilter: 'blur(8px)',
                                                    color: course.badgeColor,
                                                    border: `1px solid ${course.badgeColor}50`,
                                                    fontWeight: 800,
                                                    fontSize: '0.72rem',
                                                    px: 0.5,
                                                }}
                                            />
                                        </Box>

                                        {/* STRICTLY STRUCTURED & ALIGNED CARD CONTENT */}
                                        <Box sx={{ p: 2.5, display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                                            {/* 1. Level Chip */}
                                            <Box sx={{ height: 26, mb: 1, display: 'flex', alignItems: 'center' }}>
                                                <Chip
                                                    label={course.level}
                                                    size="small"
                                                    sx={{
                                                        fontWeight: 700,
                                                        fontSize: '0.65rem',
                                                        height: 22,
                                                        background: 'rgba(255,255,255,0.08)',
                                                        color: 'rgba(255,255,255,0.9)',
                                                    }}
                                                />
                                            </Box>

                                            {/* 2. Course Title (Fixed Height: 44px) */}
                                            <Typography
                                                variant="h6"
                                                fontWeight={900}
                                                sx={{
                                                    fontSize: '1.1rem',
                                                    color: '#ffffff',
                                                    lineHeight: 1.25,
                                                    mb: 1,
                                                    height: 44,
                                                    display: '-webkit-box',
                                                    WebkitLineClamp: 2,
                                                    WebkitBoxOrient: 'vertical',
                                                    overflow: 'hidden',
                                                }}
                                            >
                                                {course.title}
                                            </Typography>

                                            {/* 3. Description (Fixed Height: 40px) */}
                                            <Typography
                                                variant="body2"
                                                color="text.secondary"
                                                sx={{
                                                    mb: 1.5,
                                                    lineHeight: 1.45,
                                                    fontSize: '0.8rem',
                                                    height: 40,
                                                    display: '-webkit-box',
                                                    WebkitLineClamp: 2,
                                                    WebkitBoxOrient: 'vertical',
                                                    overflow: 'hidden',
                                                }}
                                            >
                                                {course.description}
                                            </Typography>

                                            {/* 4. Course Metrics Pills (Fixed Height: 48px) */}
                                            <Grid container spacing={1} sx={{ mb: 1.5, height: 48 }}>
                                                <Grid item xs={6}>
                                                    <Box
                                                        sx={{
                                                            p: 0.8,
                                                            height: '100%',
                                                            borderRadius: 2,
                                                            background: 'rgba(255,255,255,0.04)',
                                                            border: '1px solid rgba(255,255,255,0.08)',
                                                            display: 'flex',
                                                            alignItems: 'center',
                                                            gap: 0.8,
                                                        }}
                                                    >
                                                        <AccessTimeIcon sx={{ color: course.badgeColor, fontSize: 16 }} />
                                                        <Box>
                                                            <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }} display="block" fontSize="0.6rem" fontWeight={600} lineHeight={1}>
                                                                Duration
                                                            </Typography>
                                                            <Typography fontWeight={800} fontSize="0.75rem" sx={{ color: '#fff' }}>
                                                                {course.duration}
                                                            </Typography>
                                                        </Box>
                                                    </Box>
                                                </Grid>

                                                <Grid item xs={6}>
                                                    <Box
                                                        sx={{
                                                            p: 0.8,
                                                            height: '100%',
                                                            borderRadius: 2,
                                                            background: 'rgba(59,154,225,0.08)',
                                                            border: '1px solid rgba(59,154,225,0.18)',
                                                            display: 'flex',
                                                            alignItems: 'center',
                                                            gap: 0.8,
                                                        }}
                                                    >
                                                        <TimerIcon sx={{ color: '#3B9AE1', fontSize: 16 }} />
                                                        <Box>
                                                            <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }} display="block" fontSize="0.6rem" fontWeight={600} lineHeight={1}>
                                                                Class Time
                                                            </Typography>
                                                            <Typography fontWeight={800} fontSize="0.75rem" sx={{ color: '#3B9AE1' }}>
                                                                1.30 Hrs / Day
                                                            </Typography>
                                                        </Box>
                                                    </Box>
                                                </Grid>
                                            </Grid>

                                            {/* 5. Key Skills Section (Fixed Height: 58px) */}
                                            <Box sx={{ height: 58, mb: 1.5 }}>
                                                <Typography variant="caption" fontWeight={800} sx={{ mb: 0.5, color: '#E5E7EB', display: 'block', fontSize: '0.7rem' }}>
                                                    Skills Mastered:
                                                </Typography>
                                                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, maxHeight: 36, overflow: 'hidden' }}>
                                                    {course.skills.slice(0, 2).map((s) => (
                                                        <Chip
                                                            key={s}
                                                            label={s}
                                                            size="small"
                                                            sx={{
                                                                fontSize: '0.64rem',
                                                                height: 20,
                                                                fontWeight: 600,
                                                                background: 'rgba(255,255,255,0.08)',
                                                                color: 'rgba(255,255,255,0.9)',
                                                            }}
                                                        />
                                                    ))}
                                                </Box>
                                            </Box>

                                            {/* 6. Language Supported Bar (Fixed Height: 24px, Anchored) */}
                                            <Box
                                                sx={{
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    gap: 0.8,
                                                    height: 24,
                                                    mb: 2,
                                                    mt: 'auto',
                                                    color: 'rgba(255,255,255,0.7)',
                                                }}
                                            >
                                                <LanguageIcon sx={{ fontSize: 15, color: course.badgeColor }} />
                                                <Typography variant="caption" fontWeight={600} fontSize="0.72rem">
                                                    Mode: {courseLanguages[course.id] || 'Tamil & English'}
                                                </Typography>
                                            </Box>

                                            {/* 7. Action Buttons (Clean & Fully Visible, No Clipping) */}
                                            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.8 }}>
                                                <Button
                                                    fullWidth
                                                    variant="contained"
                                                    onClick={() => navigate(`/courses/${course.id}`)}
                                                    sx={{
                                                        background: `linear-gradient(135deg, ${course.badgeColor}, ${course.badgeColor}CC)`,
                                                        color: '#ffffff',
                                                        fontWeight: 800,
                                                        borderRadius: '50px',
                                                        py: 0.8,
                                                        fontSize: '0.78rem',
                                                        boxShadow: `0 4px 12px ${course.badgeColor}30`,
                                                        '&:hover': {
                                                            transform: 'translateY(-2px)',
                                                            boxShadow: `0 6px 16px ${course.badgeColor}50`,
                                                        },
                                                        transition: 'all 0.25s',
                                                    }}
                                                >
                                                    Explore Curriculum →
                                                </Button>

                                                <Button
                                                    fullWidth
                                                    variant="outlined"
                                                    onClick={() => handleOpenDemo(course.title)}
                                                    sx={{
                                                        borderColor: course.badgeColor,
                                                        color: course.badgeColor,
                                                        fontWeight: 700,
                                                        borderRadius: '50px',
                                                        py: 0.65,
                                                        fontSize: '0.74rem',
                                                        '&:hover': {
                                                            background: `${course.badgeColor}12`,
                                                            borderColor: course.badgeColor,
                                                        },
                                                    }}
                                                >
                                                    Book Free Demo
                                                </Button>
                                            </Box>
                                        </Box>
                                    </Paper>
                                </motion.div>
                            </Box>
                        ))}
                    </Box>
                </Container>
            </Box>

            {/* ── WHY GENZEN (ANIMATED DARK NAVY GLASSMORPHISM SECTION WITH BACKGROUND IMAGE & PARTICLES) ── */}
            <Box
                sx={{
                    py: { xs: 10, md: 14 },
                    position: 'relative',
                    overflow: 'hidden',
                    backgroundImage: `linear-gradient(180deg, rgba(6, 13, 30, 0.88) 0%, rgba(10, 31, 92, 0.82) 50%, rgba(6, 13, 30, 0.88) 100%), url('/hero-bg.png')`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundAttachment: 'fixed',
                    borderTop: '1px solid rgba(59,154,225,0.2)',
                    borderBottom: '1px solid rgba(59,154,225,0.2)',
                }}
            >
                {/* Floating particle dots */}
                <HeroParticles />

                {/* Glow Orbs */}
                <Box
                    sx={{
                        position: 'absolute',
                        top: '20%',
                        left: '5%',
                        width: 380,
                        height: 380,
                        borderRadius: '50%',
                        background: 'radial-gradient(circle, rgba(124,58,237,0.22) 0%, transparent 70%)',
                        pointerEvents: 'none',
                        filter: 'blur(50px)',
                    }}
                />
                <Box
                    sx={{
                        position: 'absolute',
                        bottom: '15%',
                        right: '8%',
                        width: 350,
                        height: 350,
                        borderRadius: '50%',
                        background: 'radial-gradient(circle, rgba(249,115,22,0.2) 0%, transparent 70%)',
                        pointerEvents: 'none',
                        filter: 'blur(50px)',
                    }}
                />

                <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 1, px: { xs: 2, sm: 3, md: 5 } }}>
                    {/* CENTERED HEADER */}
                    <Box sx={{ textAlign: 'center', mb: { xs: 6, md: 8 }, maxWidth: 800, mx: 'auto' }}>
                        <Chip
                            label="⚡ The GenZen Difference"
                            sx={{
                                background: 'rgba(251,191,36,0.12)',
                                color: '#FBBF24',
                                border: '1px solid rgba(251,191,36,0.4)',
                                fontWeight: 800,
                                mb: 2,
                                px: 2,
                                py: 0.6,
                                fontSize: '0.85rem',
                                borderRadius: '50px',
                                boxShadow: '0 0 20px rgba(251,191,36,0.2)',
                            }}
                        />
                        <Typography
                            variant="h2"
                            fontWeight={900}
                            gutterBottom
                            sx={{
                                fontSize: { xs: '2.2rem', sm: '2.8rem', md: '3.2rem' },
                                color: '#ffffff',
                                letterSpacing: '-0.02em',
                            }}
                        >
                            Why Future Engineers Choose Us
                        </Typography>
                        <Typography
                            variant="h6"
                            sx={{ fontWeight: 400, color: 'rgba(255,255,255,0.85)', fontSize: '1.1rem' }}
                        >
                            Complete career ecosystem built to transition you smoothly into high-growth tech roles.
                        </Typography>
                    </Box>

                    <Grid container justifyContent="center">
                        {/* SHIFTED CARDS GRID */}
                        <Grid item xs={12} md={10} lg={10} sx={{ transform: { xs: 'none', lg: 'translateX(180px)' } }}>
                            <motion.div
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true, margin: "-50px" }}
                                variants={{
                                    hidden: { opacity: 0 },
                                    visible: {
                                        opacity: 1,
                                        transition: { staggerChildren: 0.15 }
                                    }
                                }}
                            >
                                <Grid container spacing={4}>
                                    {whyFeatures.map((f, i) => (
                                        <Grid item xs={12} sm={6} key={f.title}>
                                            <motion.div
                                                variants={{
                                                    hidden: { opacity: 0, y: 40 },
                                                    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
                                                }}
                                                whileHover={{ y: -8, scale: 1.02 }}
                                                style={{ height: '100%' }}
                                            >
                                                <Box
                                                    sx={{
                                                        p: 3.5,
                                                        borderRadius: '24px',
                                                        border: '1px solid rgba(255, 255, 255, 0.08)',
                                                        background: 'linear-gradient(145deg, rgba(13, 27, 48, 0.85) 0%, rgba(6, 13, 30, 0.92) 100%)',
                                                        backdropFilter: 'blur(20px)',
                                                        height: '100%',
                                                        display: 'flex',
                                                        flexDirection: 'column',
                                                        alignItems: 'center',
                                                        textAlign: 'center',
                                                        boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
                                                        transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                                                        position: 'relative',
                                                        overflow: 'hidden',
                                                        '&::before': {
                                                            content: '""',
                                                            position: 'absolute',
                                                            top: 0,
                                                            left: 0,
                                                            right: 0,
                                                            height: '4px',
                                                            background: genzenGradient,
                                                            opacity: 0,
                                                            transition: 'opacity 0.4s ease',
                                                        },
                                                        '&:hover': {
                                                            borderColor: 'rgba(59,154,225,0.3)',
                                                            boxShadow: '0 30px 60px rgba(59,154,225,0.2)',
                                                            '&::before': { opacity: 1 },
                                                        },
                                                    }}
                                                >
                                                    {/* Image Container */}
                                                    <Box
                                                        component="img"
                                                        src={f.image}
                                                        alt={f.title}
                                                        sx={{
                                                            width: '100%',
                                                            height: 180,
                                                            objectFit: 'cover',
                                                            borderRadius: '16px',
                                                            mb: 3,
                                                            boxShadow: '0 10px 25px rgba(0,0,0,0.3)',
                                                            border: '1px solid rgba(255,255,255,0.05)',
                                                        }}
                                                    />

                                                    <Typography variant="h6" fontWeight={800} gutterBottom sx={{ fontSize: '1.25rem', color: '#ffffff', mb: 1.2 }}>
                                                        {f.title}
                                                    </Typography>

                                                    <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', lineHeight: 1.7, fontSize: '0.9rem' }}>
                                                        {f.desc}
                                                    </Typography>
                                                </Box>
                                            </motion.div>
                                        </Grid>
                                    ))}
                                </Grid>
                            </motion.div>
                        </Grid>
                    </Grid>
                </Container>
            </Box>

            {/* ── REVIEWS SECTION ──────────────────────────────── */}
            <ReviewsSection />

            {/* ── PLACEMENT PARTNERS ───────────────────────────── */}
            <Box
                sx={{
                    py: { xs: 7, md: 10 },
                    background: 'linear-gradient(135deg, #060D1E 0%, #0A1535 40%, #0D1B30 70%, #060D1E 100%)',
                    borderTop: '1px solid rgba(59,154,225,0.2)',
                    borderBottom: '1px solid rgba(59,154,225,0.2)',
                    overflow: 'hidden',
                    position: 'relative',
                }}
            >
                {/* Dark dot grid pattern */}
                <Box sx={{
                    position: 'absolute', inset: 0, pointerEvents: 'none',
                    backgroundImage: 'radial-gradient(circle, rgba(59,154,225,0.18) 1px, transparent 1px)',
                    backgroundSize: '28px 28px',
                    opacity: 0.55,
                }} />
                {/* Glow orbs */}
                <Box sx={{ position: 'absolute', top: '-10%', left: '10%', width: 420, height: 420, borderRadius: '50%', background: 'radial-gradient(circle, rgba(59,154,225,0.12) 0%, transparent 70%)', filter: 'blur(70px)', pointerEvents: 'none' }} />
                <Box sx={{ position: 'absolute', bottom: '-5%', right: '8%', width: 380, height: 380, borderRadius: '50%', background: 'radial-gradient(circle, rgba(124,58,237,0.12) 0%, transparent 70%)', filter: 'blur(70px)', pointerEvents: 'none' }} />
                <Box sx={{ position: 'absolute', top: '40%', left: '50%', width: 300, height: 300, borderRadius: '50%', background: 'radial-gradient(circle, rgba(249,115,22,0.08) 0%, transparent 70%)', filter: 'blur(60px)', pointerEvents: 'none', transform: 'translateX(-50%)' }} />

                {/* Header */}
                <Box sx={{ textAlign: 'center', mb: 5, position: 'relative', zIndex: 1 }}>
                    <Chip
                        label="🏢 Placement Partners"
                        sx={{
                            background: 'rgba(59,154,225,0.15)',
                            color: '#3B9AE1',
                            fontWeight: 700,
                            mb: 1.5,
                            px: 1.5,
                            fontSize: '0.82rem',
                            border: '1px solid rgba(59,154,225,0.35)',
                            boxShadow: '0 0 16px rgba(59,154,225,0.2)',
                        }}
                    />
                    <Typography
                        variant="h4"
                        fontWeight={900}
                        sx={{
                            color: '#ffffff',
                            fontSize: { xs: '1.6rem', md: '2rem' },
                            letterSpacing: '-0.02em',
                        }}
                    >
                        Our Alumni Excel At Top Global Companies
                    </Typography>
                    <Typography variant="body1" sx={{ color: 'rgba(255,255,255,0.5)', mt: 1, fontSize: '0.95rem' }}>
                        1,500+ students placed in leading MNCs across India & globally
                    </Typography>
                </Box>

                {/* Scrolling Logo Marquee */}
                {(() => {
                    const logoPartners = [
                        {
                            name: 'Infosys', color: '#007CC3',
                            logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Infosys_logo.svg/1200px-Infosys_logo.svg.png',
                        },
                        {
                            name: 'TCS', color: '#1A3B6E',
                            logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b1/Tata_Consultancy_Services_Logo.svg/1200px-Tata_Consultancy_Services_Logo.svg.png',
                        },
                        {
                            name: 'Wipro', color: '#341C6E',
                            logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a0/Wipro_Primary_Logo_Color_RGB.svg/1200px-Wipro_Primary_Logo_Color_RGB.svg.png',
                        },
                        {
                            name: 'Zoho', color: '#E42527',
                            logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e9/Zoho_logo.svg/1200px-Zoho_logo.svg.png',
                        },
                        {
                            name: 'HCL Tech', color: '#0082CB',
                            logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/94/HCLTech_logo.svg/1200px-HCLTech_logo.svg.png',
                        },
                        {
                            name: 'Accenture', color: '#A100FF',
                            logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/Accenture.svg/1200px-Accenture.svg.png',
                        },
                        {
                            name: 'Deloitte', color: '#86BC25',
                            logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/56/Deloitte.svg/1200px-Deloitte.svg.png',
                        },
                        {
                            name: 'Cognizant', color: '#0033A0',
                            logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/32/Cognizant_logo_2022.svg/1200px-Cognizant_logo_2022.svg.png',
                        },
                        {
                            name: 'Capgemini', color: '#0070AD',
                            logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/59/Capgemini_201x_logo.svg/1200px-Capgemini_201x_logo.svg.png',
                        },
                        {
                            name: 'Amazon', color: '#FF9900',
                            logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Amazon_logo.svg/1200px-Amazon_logo.svg.png',
                        },
                    ];
                    const doubled = [...logoPartners, ...logoPartners];

                    return (
                        <Box sx={{ position: 'relative', overflow: 'hidden' }}>
                            {/* Left fade */}
                            <Box sx={{ position: 'absolute', top: 0, left: 0, bottom: 0, width: 100, zIndex: 2, background: 'linear-gradient(to right, #060D1E, transparent)', pointerEvents: 'none' }} />
                            {/* Right fade */}
                            <Box sx={{ position: 'absolute', top: 0, right: 0, bottom: 0, width: 100, zIndex: 2, background: 'linear-gradient(to left, #060D1E, transparent)', pointerEvents: 'none' }} />

                            <Box
                                component={motion.div}
                                animate={{ x: ['-50%', '0%'] }}
                                transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                                sx={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '18px',
                                    width: 'max-content',
                                    py: 2,
                                }}
                            >
                                {doubled.map((partner, i) => (
                                    <Box
                                        key={i}
                                        sx={{
                                            display: 'flex',
                                            flexDirection: 'column',
                                            alignItems: 'center',
                                            gap: 1.5,
                                            px: 3,
                                            py: 2.8,
                                            borderRadius: '18px',
                                            background: 'rgba(255,255,255,0.07)',
                                            border: '1.5px solid rgba(255,255,255,0.1)',
                                            backdropFilter: 'blur(12px)',
                                            minWidth: 150,
                                            boxShadow: '0 4px 24px rgba(0,0,0,0.35)',
                                            transition: 'all 0.35s ease',
                                            cursor: 'pointer',
                                            flexShrink: 0,
                                            '&:hover': {
                                                transform: 'translateY(-8px) scale(1.05)',
                                                boxShadow: `0 24px 48px rgba(0,0,0,0.5), 0 0 0 1.5px ${partner.color}60`,
                                                borderColor: `${partner.color}70`,
                                                background: 'rgba(255,255,255,0.12)',
                                            },
                                        }}
                                    >
                                        {/* Logo image container */}
                                        <Box
                                            sx={{
                                                width: 80,
                                                height: 44,
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                            }}
                                        >
                                            <Box
                                                component="img"
                                                src={partner.logo}
                                                alt={partner.name}
                                                sx={{
                                                    maxWidth: '100%',
                                                    maxHeight: '100%',
                                                    objectFit: 'contain',
                                                    filter: 'drop-shadow(0 2px 6px rgba(0,0,0,0.4))',
                                                    opacity: 1,
                                                    transition: 'all 0.3s',
                                                    '&:hover': {
                                                        filter: `drop-shadow(0 4px 12px ${partner.color}80)`,
                                                    },
                                                }}
                                                onError={(e) => {
                                                    e.target.style.display = 'none';
                                                    e.target.parentElement.innerHTML = `<span style="font-size:1rem;font-weight:900;color:${partner.color}">${partner.name}</span>`;
                                                }}
                                            />
                                        </Box>

                                        {/* Company name */}
                                        <Typography
                                            fontWeight={700}
                                            fontSize="0.78rem"
                                            sx={{
                                                color: 'rgba(255,255,255,0.75)',
                                                letterSpacing: '0.05em',
                                                textTransform: 'uppercase',
                                                textShadow: '0 1px 4px rgba(0,0,0,0.5)',
                                            }}
                                        >
                                            {partner.name}
                                        </Typography>
                                    </Box>
                                ))}
                            </Box>
                        </Box>
                    );
                })()}
            </Box>

            {/* ── FAQ SECTION ──────────────────────────────────── */}
            <Box sx={{ py: { xs: 8, md: 12 } }}>
                <Container maxWidth="md">
                    <Box sx={{ textAlign: 'center', mb: 6 }}>
                        <Chip
                            label="Got Questions?"
                            sx={{
                                background: isDark ? 'rgba(124,58,237,0.12)' : 'rgba(124,58,237,0.08)',
                                color: '#7C3AED',
                                fontWeight: 700,
                                mb: 2,
                            }}
                        />
                        <Typography variant="h3" fontWeight={900} gutterBottom sx={{ color: isDark ? '#fff' : '#0A1F5C' }}>
                            Frequently Asked Questions
                        </Typography>
                    </Box>
                    {faqs.map((faq, i) => (
                        <Accordion
                            key={i}
                            elevation={0}
                            sx={{
                                mb: 2,
                                border: `1px solid ${isDark ? 'rgba(255,255,255,0.08)' : 'rgba(37,99,235,0.12)'
                                    }`,
                                borderRadius: '16px !important',
                                background: isDark ? '#0D1B30' : '#ffffff',
                                '&:before': { display: 'none' },
                                '&.Mui-expanded': { borderColor: 'primary.main' },
                            }}
                        >
                            <AccordionSummary expandIcon={<ExpandMoreIcon sx={{ color: isDark ? '#3B9AE1' : '#2563EB' }} />}>
                                <Typography fontWeight={700} sx={{ fontSize: '1.02rem' }}>
                                    {faq.q}
                                </Typography>
                            </AccordionSummary>
                            <AccordionDetails>
                                <Typography color="text.secondary" lineHeight={1.8}>
                                    {faq.a}
                                </Typography>
                            </AccordionDetails>
                        </Accordion>
                    ))}
                </Container>
            </Box >

            {/* ── CALL TO ACTION BANNER ────────────────────────── */}
            < Box
                sx={{
                    py: { xs: 8, md: 12 },
                    background: genzenGradient,
                    position: 'relative',
                    overflow: 'hidden',
                }}
            >
                <Container maxWidth="md" sx={{ textAlign: 'center', position: 'relative', zIndex: 1 }}>
                    <Typography variant="h3" sx={{ color: '#fff', fontWeight: 900, mb: 2, fontSize: { xs: '2rem', md: '2.8rem' } }}>
                        Ready to Accelerate Your Tech Career?
                    </Typography>
                    <Typography sx={{ color: 'rgba(255,255,255,0.9)', mb: 4, fontSize: '1.1rem', maxWidth: 650, mx: 'auto' }}>
                        Join over 1,500+ successful graduates. Schedule your free 1-on-1 counseling session and demo class today.
                    </Typography>
                    <Button
                        size="large"
                        onClick={() => handleOpenDemo('General Demo Booking')}
                        sx={{
                            background: '#ffffff',
                            color: '#0A1F5C',
                            fontWeight: 800,
                            px: 5,
                            py: 1.8,
                            fontSize: '1.05rem',
                            borderRadius: '50px',
                            boxShadow: '0 8px 30px rgba(0,0,0,0.25)',
                            '&:hover': {
                                background: '#F8FAFF',
                                transform: 'translateY(-3px)',
                                boxShadow: '0 12px 35px rgba(0,0,0,0.35)',
                            },
                            transition: 'all 0.3s',
                        }}
                    >
                        🚀 Book Your Free Demo Today
                    </Button>
                </Container>
            </Box >

            <EnquiryDialog open={demoOpen} onClose={() => setDemoOpen(false)} title={`Book Demo — ${selectedCourseTitle}`} />
        </Box >
    );
};

export default HomePage;
