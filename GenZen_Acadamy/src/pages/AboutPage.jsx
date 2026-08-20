import {
    Box, Container, Grid, Typography, Paper, Avatar, Chip, Divider, useTheme,
} from '@mui/material';
import { motion } from 'framer-motion';
import ReviewsSection from '../components/ReviewsSection';
import { genzenGradient } from '../theme/theme';

const team = [
    { name: 'Karthik Sundaram', role: 'Head of Full Stack Track', exp: '12 Yrs @ TCS & Zoho', image: 'https://i.pravatar.cc/150?img=11', color: '#3B9AE1' },
    { name: 'Divya Menon', role: 'Data Science Lead', exp: '9 Yrs @ Accenture AI', image: 'https://i.pravatar.cc/150?img=5', color: '#7C3AED' },
    { name: 'Rajan Pillai', role: 'Analytics & BI Expert', exp: '11 Yrs @ Deloitte', image: 'https://i.pravatar.cc/150?img=8', color: '#D6249F' },
    { name: 'Aishwarya Raj', role: 'QA & Automation Trainer', exp: '8 Yrs @ Infosys & HCL', image: 'https://i.pravatar.cc/150?img=9', color: '#F97316' },
];

const milestones = [
    { year: '2019', event: 'GenZen Academy Founded in Chennai' },
    { year: '2020', event: 'Crossed 200 Students · Online Batches Launched' },
    { year: '2021', event: '500+ Placements · First Corporate Partnership' },
    { year: '2022', event: 'Expanded to 4 Courses · New Campus Opened' },
    { year: '2023', event: '1,000+ Alumni · 80+ Hiring Partners' },
    { year: '2024', event: '1,500+ Students · Expansion to 3 Cities' },
];

/* Shared compact section label */
const SectionLabel = ({ emoji, text, color = '#3B9AE1', bg = 'rgba(59,154,225,0.14)', border = 'rgba(59,154,225,0.3)' }) => (
    <Chip
        label={`${emoji} ${text}`}
        sx={{
            background: bg, color, fontWeight: 700,
            mb: 1.5, px: 1.5, fontSize: '0.8rem',
            border: `1px solid ${border}`, borderRadius: '50px',
            display: 'flex', mx: 'auto', width: 'fit-content',
        }}
    />
);

const AboutPage = () => {
    const theme = useTheme();
    const isDark = theme.palette.mode === 'dark';

    const headingColor = isDark ? '#ffffff' : '#0D1B2A';
    const subColor = isDark ? 'rgba(255,255,255,0.58)' : 'rgba(13,27,42,0.6)';
    const cardBg = isDark
        ? 'linear-gradient(145deg, rgba(13,27,48,0.93) 0%, rgba(6,13,30,0.97) 100%)'
        : '#ffffff';
    const cardBorder = isDark ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.08)';
    const cardShadow = isDark ? '0 8px 32px rgba(0,0,0,0.45)' : '0 4px 20px rgba(0,0,0,0.07)';
    const pageBg = isDark
        ? 'linear-gradient(135deg, #060D1E 0%, #0A1535 40%, #0D1B30 70%, #060D1E 100%)'
        : 'linear-gradient(135deg, #F0F4FF 0%, #EFF6FF 50%, #F5F0FF 100%)';
    const sectionBorderColor = isDark ? 'rgba(59,154,225,0.15)' : 'rgba(37,99,235,0.12)';

    return (
        <Box sx={{ minHeight: '100vh', pt: { xs: 10, md: 12 }, background: pageBg, position: 'relative', overflowX: 'hidden' }}>
            {/* Dot grid */}
            <Box sx={{
                position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0,
                backgroundImage: isDark
                    ? 'radial-gradient(circle, rgba(59,154,225,0.14) 1px, transparent 1px)'
                    : 'radial-gradient(circle, rgba(37,99,235,0.07) 1px, transparent 1px)',
                backgroundSize: '28px 28px', opacity: 0.55,
            }} />
            {/* Glow orbs */}
            <Box sx={{ position: 'fixed', top: '5%', left: '5%', width: 450, height: 450, borderRadius: '50%', background: 'radial-gradient(circle, rgba(59,154,225,0.08) 0%, transparent 70%)', filter: 'blur(80px)', pointerEvents: 'none', zIndex: 0 }} />
            <Box sx={{ position: 'fixed', bottom: '10%', right: '5%', width: 380, height: 380, borderRadius: '50%', background: 'radial-gradient(circle, rgba(124,58,237,0.08) 0%, transparent 70%)', filter: 'blur(80px)', pointerEvents: 'none', zIndex: 0 }} />

            <Box sx={{ position: 'relative', zIndex: 1 }}>
                {/* ── HERO ── */}
                <Container maxWidth="md" sx={{ textAlign: 'center', pt: { xs: 4, md: 6 }, pb: { xs: 5, md: 7 }, px: { xs: 2, sm: 3 }, borderBottom: `1px solid ${sectionBorderColor}`, mb: { xs: 5, md: 7 } }}>
                    <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                        <Chip label="🏛️ About Us" sx={{
                            background: isDark ? 'rgba(59,154,225,0.14)' : 'rgba(37,99,235,0.09)',
                            color: isDark ? '#3B9AE1' : '#2563EB',
                            fontWeight: 700, mb: 2, px: 2, fontSize: '0.82rem',
                            border: isDark ? '1px solid rgba(59,154,225,0.32)' : '1px solid rgba(37,99,235,0.22)',
                            borderRadius: '50px',
                        }} />
                        <Typography variant="h4" fontWeight={900} sx={{ color: headingColor, mb: 1.5, fontSize: { xs: '1.5rem', sm: '2rem', md: '2.4rem' }, letterSpacing: '-0.02em' }}>
                            About{' '}
                            <Box component="span" sx={{ background: genzenGradient, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                                GenZen Academy
                            </Box>
                        </Typography>
                        <Typography sx={{ color: subColor, fontSize: { xs: '0.9rem', md: '0.98rem' }, lineHeight: 1.75, maxWidth: 560, mx: 'auto' }}>
                            We bridge the gap between education and industry — transforming ambitious learners into high-performing tech professionals.
                        </Typography>
                    </motion.div>
                </Container>

                {/* ── MISSION / VISION / APPROACH ── */}
                <Container maxWidth="lg" sx={{ mb: { xs: 8, md: 10 }, px: { xs: 2, sm: 3, md: 4 } }}>
                    <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: { xs: 3, md: 4 }, justifyContent: 'center', alignItems: 'stretch' }}>
                        {[
                            { icon: '🎯', title: 'Our Mission', text: 'Deliver world-class IT training that empowers individuals to build successful, future-proof tech careers through practical skills and real-world experience.', color: '#3B9AE1' },
                            { icon: '🔭', title: 'Our Vision', text: "Become India's most trusted IT training academy — creating industry leaders, innovators, and entrepreneurs who shape the future of technology.", color: '#7C3AED' },
                            { icon: '💡', title: 'Our Approach', text: "'Learn by Doing' methodology — every concept immediately applied through live projects, peer reviews, and industry-grade assignments. No passive lectures.", color: '#D6249F' },
                        ].map((item, i) => (
                            <Box key={item.title} sx={{ flex: '1 1 0', display: 'flex' }}>
                                <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15, duration: 0.5 }} style={{ width: '100%', display: 'flex' }}>
                                    <Paper elevation={0} sx={{
                                        p: { xs: 3, md: 4 }, borderRadius: '20px', width: '100%',
                                        border: `1px solid ${cardBorder}`, background: cardBg,
                                        backdropFilter: 'blur(16px)', boxShadow: cardShadow,
                                        transition: 'all 0.4s cubic-bezier(0.4,0,0.2,1)', position: 'relative', overflow: 'hidden',
                                        display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center',
                                        '&::before': { content: '""', position: 'absolute', top: 0, left: 0, right: 0, height: '4px', background: `linear-gradient(90deg, ${item.color}, ${item.color}70)` },
                                        '&:hover': { borderColor: `${item.color}50`, transform: 'translateY(-8px)', boxShadow: isDark ? `0 24px 50px rgba(0,0,0,0.6), 0 0 0 1px ${item.color}30` : `0 16px 40px rgba(0,0,0,0.15)` },
                                    }}>
                                        <Box sx={{ width: 70, height: 70, borderRadius: '50%', background: `${item.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.2rem', mb: 2.5, border: `1px solid ${item.color}30`, boxShadow: `0 0 20px ${item.color}20` }}>
                                            {item.icon}
                                        </Box>
                                        <Typography variant="h5" fontWeight={800} gutterBottom sx={{ color: headingColor, fontSize: '1.25rem', mb: 1.5 }}>{item.title}</Typography>
                                        <Typography sx={{ color: subColor, lineHeight: 1.7, fontSize: '0.95rem' }}>{item.text}</Typography>
                                    </Paper>
                                </motion.div>
                            </Box>
                        ))}
                    </Box>
                </Container>

                {/* ── TIMELINE ── */}
                <Box sx={{ py: { xs: 6, md: 8 }, mb: { xs: 5, md: 7 }, borderTop: `1px solid ${sectionBorderColor}`, borderBottom: `1px solid ${sectionBorderColor}` }}>
                    <Container maxWidth="md" sx={{ px: { xs: 2, sm: 3 } }}>
                        <SectionLabel emoji="📅" text="Our Story" color={isDark ? '#A78BFA' : '#7C3AED'} bg={isDark ? 'rgba(124,58,237,0.13)' : 'rgba(124,58,237,0.08)'} border={isDark ? 'rgba(124,58,237,0.32)' : 'rgba(124,58,237,0.22)'} />
                        <Typography variant="h5" fontWeight={900} textAlign="center" sx={{ color: headingColor, fontSize: { xs: '1.3rem', md: '1.7rem' }, letterSpacing: '-0.02em', mb: 0.8 }}>
                            Our Journey
                        </Typography>
                        <Typography sx={{ color: subColor, textAlign: 'center', mb: 5, fontSize: '0.9rem' }}>
                            From a small classroom to shaping 1,500+ tech careers
                        </Typography>
                        {milestones.map((m, i) => (
                            <motion.div key={m.year} initial={{ opacity: 0, x: i % 2 === 0 ? -22 : 22 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}>
                                <Box sx={{
                                    display: 'flex', alignItems: 'center', gap: { xs: 2, sm: 2.5 },
                                    mb: 2, p: { xs: 2, sm: 2.5 }, borderRadius: '12px',
                                    background: isDark ? 'rgba(255,255,255,0.035)' : 'rgba(37,99,235,0.04)',
                                    border: `1px solid ${isDark ? 'rgba(255,255,255,0.06)' : 'rgba(37,99,235,0.09)'}`,
                                    transition: 'all 0.25s',
                                    '&:hover': { background: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(37,99,235,0.08)', borderColor: 'rgba(59,154,225,0.3)', transform: 'translateX(5px)' },
                                }}>
                                    <Chip label={m.year} sx={{ background: genzenGradient, color: '#fff', fontWeight: 800, fontSize: '0.85rem', minWidth: 60, flexShrink: 0, boxShadow: '0 3px 10px rgba(37,99,235,0.35)' }} />
                                    <Typography variant="body2" fontWeight={600} sx={{ color: headingColor, fontSize: '0.9rem' }}>{m.event}</Typography>
                                </Box>
                            </motion.div>
                        ))}
                    </Container>
                </Box>

                {/* ── TEAM ── */}
                <Container maxWidth="lg" sx={{ mb: { xs: 6, md: 8 }, px: { xs: 2, sm: 3, md: 4 } }}>
                    <SectionLabel emoji="👩‍🏫" text="Expert Trainers" color={isDark ? '#FB923C' : '#EA580C'} bg={isDark ? 'rgba(249,115,22,0.12)' : 'rgba(249,115,22,0.08)'} border={isDark ? 'rgba(249,115,22,0.28)' : 'rgba(249,115,22,0.2)'} />
                    <Typography variant="h5" fontWeight={900} textAlign="center" sx={{ color: headingColor, fontSize: { xs: '1.3rem', md: '1.7rem' }, letterSpacing: '-0.02em', mb: 0.8 }}>
                        Meet Our Expert Trainers
                    </Typography>
                    <Typography sx={{ color: subColor, textAlign: 'center', mb: 5, fontSize: '0.9rem' }}>
                        Industry veterans with decades of combined experience
                    </Typography>
                    <Grid container spacing={{ xs: 3, md: 4 }} justifyContent="center">
                        {team.map((member, i) => (
                            <Grid item xs={12} sm={6} md={3} key={member.name} sx={{ display: 'flex' }}>
                                <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.5 }} whileHover={{ y: -8 }} style={{ width: '100%', display: 'flex' }}>
                                    <Paper elevation={0} sx={{
                                        p: { xs: 3, md: 3.5 }, borderRadius: '20px', textAlign: 'center', width: '100%',
                                        border: `1px solid ${cardBorder}`, background: cardBg,
                                        backdropFilter: 'blur(16px)', boxShadow: cardShadow,
                                        transition: 'all 0.4s cubic-bezier(0.4,0,0.2,1)',
                                        display: 'flex', flexDirection: 'column', alignItems: 'center',
                                        '&:hover': { borderColor: `${member.color}50`, boxShadow: isDark ? `0 24px 50px rgba(0,0,0,0.6), 0 0 0 1px ${member.color}30` : `0 16px 40px rgba(0,0,0,0.15)` },
                                    }}>
                                        <Box sx={{ position: 'relative', mb: 2.5 }}>
                                            <Box sx={{ position: 'absolute', inset: -4, borderRadius: '50%', background: `linear-gradient(135deg, ${member.color}, transparent)`, opacity: 0.5, filter: 'blur(8px)' }} />
                                            <Avatar src={member.image} alt={member.name} sx={{ width: 90, height: 90, border: `3px solid ${cardBg}`, boxShadow: `0 8px 24px rgba(0,0,0,0.4)`, position: 'relative', zIndex: 1 }} />
                                        </Box>
                                        <Typography variant="h6" fontWeight={800} sx={{ color: headingColor, fontSize: '1.05rem', mb: 0.5 }}>{member.name}</Typography>
                                        <Typography variant="caption" fontWeight={700} display="block" mb={1} sx={{ color: member.color, fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{member.role}</Typography>
                                        <Typography variant="body2" sx={{ color: subColor, fontSize: '0.85rem', mt: 'auto' }}>{member.exp}</Typography>
                                    </Paper>
                                </motion.div>
                            </Grid>
                        ))}
                    </Grid>
                </Container>

                {/* ── REVIEWS ── */}
                <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3, md: 4 }, pb: 8 }}>
                    <ReviewsSection />
                </Container>
            </Box>
        </Box>
    );
};

export default AboutPage;
