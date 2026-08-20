import { useState } from 'react';
import {
    Box, Container, Grid, Typography, Paper, Chip, Button,
    Stepper, Step, StepLabel, StepContent, Accordion,
    AccordionSummary, AccordionDetails, useTheme,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import AssessmentIcon from '@mui/icons-material/Assessment';
import DescriptionIcon from '@mui/icons-material/Description';
import RecordVoiceOverIcon from '@mui/icons-material/RecordVoiceOver';
import PeopleIcon from '@mui/icons-material/People';
import HandshakeIcon from '@mui/icons-material/Handshake';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import MonetizationOnIcon from '@mui/icons-material/MonetizationOn';
import TrackChangesIcon from '@mui/icons-material/TrackChanges';
import { motion } from 'framer-motion';
import placementSteps from '../data/placementSteps';
import EnquiryDialog from '../components/EnquiryDialog';
import { genzenGradient } from '../theme/theme';

const iconMap = {
    Assessment: AssessmentIcon,
    Description: DescriptionIcon,
    RecordVoiceOver: RecordVoiceOverIcon,
    People: PeopleIcon,
    Handshake: HandshakeIcon,
    CalendarMonth: CalendarMonthIcon,
    MonetizationOn: MonetizationOnIcon,
    TrackChanges: TrackChangesIcon,
};

const stats = [
    { value: '88%', label: 'Placement Rate', icon: '🎯' },
    { value: '₹5.2L', label: 'Avg. Package', icon: '💼' },
    { value: '₹18L', label: 'Highest Package', icon: '🏆' },
    { value: '80+', label: 'Hiring Partners', icon: '🤝' },
];

const placementFaqs = [
    { q: 'Is placement guaranteed?', a: 'We provide dedicated placement support for every student. Our 88% placement rate reflects our commitment, though final outcomes depend on individual performance and market conditions.' },
    { q: "What if I don't get placed in the first attempt?", a: 'Our placement team continues to support you, providing additional interview practice and referring you to new openings until you land a job.' },
    { q: 'Do you support career switchers?', a: 'Absolutely! Many successful alumni are career changers from non-IT backgrounds. Our curriculum is beginner-friendly with extra mentoring for switchers.' },
    { q: 'What types of companies do you partner with?', a: 'MNCs (TCS, Infosys, Wipro, Accenture), product companies (Zoho, Freshworks), analytics firms (Deloitte, EY), and high-growth startups across major tech hubs.' },
];

const logoPartners = [
    { name: 'Infosys', color: '#007CC3', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Infosys_logo.svg/1200px-Infosys_logo.svg.png' },
    { name: 'TCS', color: '#1A3B6E', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b1/Tata_Consultancy_Services_Logo.svg/1200px-Tata_Consultancy_Services_Logo.svg.png' },
    { name: 'Wipro', color: '#341C6E', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a0/Wipro_Primary_Logo_Color_RGB.svg/1200px-Wipro_Primary_Logo_Color_RGB.svg.png' },
    { name: 'Zoho', color: '#E42527', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e9/Zoho_logo.svg/1200px-Zoho_logo.svg.png' },
    { name: 'HCL Tech', color: '#0082CB', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/94/HCLTech_logo.svg/1200px-HCLTech_logo.svg.png' },
    { name: 'Accenture', color: '#A100FF', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/Accenture.svg/1200px-Accenture.svg.png' },
    { name: 'Deloitte', color: '#86BC25', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/56/Deloitte.svg/1200px-Deloitte.svg.png' },
    { name: 'Cognizant', color: '#0033A0', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/32/Cognizant_logo_2022.svg/1200px-Cognizant_logo_2022.svg.png' },
    { name: 'Capgemini', color: '#0070AD', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/59/Capgemini_201x_logo.svg/1200px-Capgemini_201x_logo.svg.png' },
    { name: 'Amazon', color: '#FF9900', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Amazon_logo.svg/1200px-Amazon_logo.svg.png' },
];

const SectionLabel = ({ emoji, text, color, bg, border }) => (
    <Chip label={`${emoji} ${text}`} sx={{ background: bg, color, fontWeight: 700, mb: 1.5, px: 1.5, fontSize: '0.8rem', border: `1px solid ${border}`, borderRadius: '50px', display: 'flex', mx: 'auto', width: 'fit-content' }} />
);

const PlacementsPage = () => {
    const theme = useTheme();
    const isDark = theme.palette.mode === 'dark';
    const [open, setOpen] = useState(false);

    const headingColor = isDark ? '#ffffff' : '#0D1B2A';
    const subColor = isDark ? 'rgba(255,255,255,0.55)' : 'rgba(13,27,42,0.58)';
    const cardBg = isDark ? 'linear-gradient(145deg, rgba(13,27,48,0.93) 0%, rgba(6,13,30,0.97) 100%)' : '#ffffff';
    const cardBorder = isDark ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.08)';
    const cardShadow = isDark ? '0 8px 28px rgba(0,0,0,0.4)' : '0 4px 16px rgba(0,0,0,0.07)';
    const pageBg = isDark ? 'linear-gradient(135deg, #060D1E 0%, #0A1535 40%, #0D1B30 70%, #060D1E 100%)' : 'linear-gradient(135deg, #F0F4FF 0%, #EFF6FF 50%, #F5F0FF 100%)';
    const sectionBorderColor = isDark ? 'rgba(59,154,225,0.15)' : 'rgba(37,99,235,0.12)';

    return (
        <Box sx={{ pt: { xs: 10, md: 12 }, pb: 10, minHeight: '100vh', background: pageBg, position: 'relative', overflowX: 'hidden' }}>
            {/* Dot grid */}
            <Box sx={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0, backgroundImage: isDark ? 'radial-gradient(circle, rgba(59,154,225,0.14) 1px, transparent 1px)' : 'radial-gradient(circle, rgba(37,99,235,0.07) 1px, transparent 1px)', backgroundSize: '28px 28px', opacity: 0.55 }} />
            <Box sx={{ position: 'fixed', top: '5%', left: '5%', width: 450, height: 450, borderRadius: '50%', background: 'radial-gradient(circle, rgba(59,154,225,0.08) 0%, transparent 70%)', filter: 'blur(80px)', pointerEvents: 'none', zIndex: 0 }} />
            <Box sx={{ position: 'fixed', bottom: '10%', right: '5%', width: 380, height: 380, borderRadius: '50%', background: 'radial-gradient(circle, rgba(124,58,237,0.08) 0%, transparent 70%)', filter: 'blur(80px)', pointerEvents: 'none', zIndex: 0 }} />

            <Box sx={{ position: 'relative', zIndex: 1 }}>
                {/* ── HERO ── */}
                <Container maxWidth="md" sx={{ textAlign: 'center', pt: { xs: 4, md: 6 }, pb: { xs: 5, md: 6 }, px: { xs: 2, sm: 3 }, borderBottom: `1px solid ${sectionBorderColor}`, mb: { xs: 5, md: 7 } }}>
                    <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                        <Chip label="🏆 Placement Record" sx={{ background: isDark ? 'rgba(59,154,225,0.14)' : 'rgba(37,99,235,0.09)', color: isDark ? '#3B9AE1' : '#2563EB', fontWeight: 700, mb: 2, px: 2, fontSize: '0.82rem', border: isDark ? '1px solid rgba(59,154,225,0.32)' : '1px solid rgba(37,99,235,0.22)', borderRadius: '50px' }} />
                        <Typography variant="h4" fontWeight={900} sx={{ color: headingColor, mb: 1.5, fontSize: { xs: '1.5rem', sm: '2rem', md: '2.4rem' }, letterSpacing: '-0.02em' }}>
                            Placement{' '}
                            <Box component="span" sx={{ background: genzenGradient, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Support</Box>
                        </Typography>
                        <Typography sx={{ color: subColor, fontSize: { xs: '0.9rem', md: '0.98rem' }, mb: 3.5, lineHeight: 1.75, maxWidth: 500, mx: 'auto' }}>
                            We walk with you until you land your dream tech job. Our 8-step placement process ensures you're always interview-ready.
                        </Typography>
                        <Button onClick={() => setOpen(true)} size="large" sx={{ background: genzenGradient, color: '#fff', fontWeight: 800, px: 4, py: 1.3, borderRadius: '50px', fontSize: '0.95rem', boxShadow: '0 6px 22px rgba(37,99,235,0.35)', '&:hover': { opacity: 0.92, transform: 'translateY(-2px)', boxShadow: '0 10px 28px rgba(37,99,235,0.45)' }, transition: 'all 0.3s' }}>
                            Get Placement Counselling
                        </Button>
                    </motion.div>
                </Container>

                {/* ── STATS ── */}
                <Container maxWidth="lg" sx={{ mb: { xs: 6, md: 8 }, px: { xs: 2, sm: 3, md: 4 } }}>
                    <Box sx={{ display: 'flex', flexWrap: { xs: 'wrap', md: 'nowrap' }, gap: { xs: 2, md: 2.5 }, justifyContent: 'center', alignItems: 'stretch' }}>
                        {stats.map((s, i) => (
                            <Box key={s.label} sx={{ flex: '1 1 0', minWidth: { xs: 'calc(50% - 8px)', md: 200 }, display: 'flex' }}>
                                <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} whileHover={{ y: -5 }} style={{ width: '100%', display: 'flex' }}>
                                    <Paper elevation={0} sx={{ width: '100%', p: { xs: 2.5, md: 3 }, textAlign: 'center', borderRadius: '16px', border: `1px solid ${cardBorder}`, background: cardBg, backdropFilter: 'blur(16px)', boxShadow: cardShadow, transition: 'all 0.3s', '&:hover': { borderColor: 'rgba(59,154,225,0.35)', boxShadow: isDark ? '0 18px 40px rgba(0,0,0,0.5)' : '0 12px 28px rgba(0,0,0,0.1)' } }}>
                                        <Typography fontSize={{ xs: '1.5rem', md: '1.7rem' }} mb={0.5}>{s.icon}</Typography>
                                        <Typography variant="h4" fontWeight={900} sx={{ background: genzenGradient, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', fontSize: { xs: '1.6rem', md: '2.2rem' } }}>
                                            {s.value}
                                        </Typography>
                                        <Typography variant="caption" fontWeight={600} sx={{ color: subColor, fontSize: '0.8rem' }}>{s.label}</Typography>
                                    </Paper>
                                </motion.div>
                            </Box>
                        ))}
                    </Box>
                </Container>

                {/* ── STEPPER ── */}
                <Container maxWidth="md" sx={{ mb: { xs: 6, md: 8 }, px: { xs: 2, sm: 3 } }}>
                    <SectionLabel emoji="⚡" text="Our Process" color={isDark ? '#A78BFA' : '#7C3AED'} bg={isDark ? 'rgba(124,58,237,0.13)' : 'rgba(124,58,237,0.08)'} border={isDark ? 'rgba(124,58,237,0.32)' : 'rgba(124,58,237,0.2)'} />
                    <Typography variant="h5" fontWeight={900} textAlign="center" sx={{ color: headingColor, fontSize: { xs: '1.3rem', md: '1.7rem' }, letterSpacing: '-0.02em', mb: 0.8 }}>
                        Our 8-Step Placement Process
                    </Typography>
                    <Typography sx={{ color: subColor, textAlign: 'center', mb: 5, fontSize: '0.9rem' }}>
                        Structured, end-to-end support beginning on Day 1 of your course
                    </Typography>
                    <Stepper orientation="vertical" nonLinear activeStep={-1} sx={{ '& .MuiStepConnector-line': { borderColor: isDark ? 'rgba(59,154,225,0.22)' : 'rgba(37,99,235,0.18)' } }}>
                        {placementSteps.map((step, i) => {
                            const IconComp = iconMap[step.icon] || AssessmentIcon;
                            return (
                                <Step key={step.id} expanded>
                                    <StepLabel StepIconComponent={() => (
                                        <Box sx={{ width: 40, height: 40, borderRadius: '50%', background: `linear-gradient(135deg, ${step.color}, ${step.color}99)`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, boxShadow: `0 3px 12px ${step.color}38` }}>
                                            <IconComp sx={{ color: '#fff', fontSize: 20 }} />
                                        </Box>
                                    )}>
                                        <motion.div initial={{ opacity: 0, x: -18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}>
                                            <Typography fontWeight={700} fontSize="0.95rem" sx={{ color: headingColor }}>
                                                Step {step.id}: {step.title}
                                            </Typography>
                                        </motion.div>
                                    </StepLabel>
                                    <StepContent>
                                        <Typography sx={{ color: subColor, pb: 0.5, lineHeight: 1.7, fontSize: '0.88rem' }}>{step.description}</Typography>
                                    </StepContent>
                                </Step>
                            );
                        })}
                    </Stepper>
                </Container>

                {/* ── HIRING PARTNERS ── */}
                <Box sx={{ py: { xs: 5, md: 7 }, mb: { xs: 5, md: 7 }, borderTop: `1px solid ${sectionBorderColor}`, borderBottom: `1px solid ${sectionBorderColor}` }}>
                    <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3, md: 4 } }}>
                        <SectionLabel emoji="🤝" text="Our Network" color={isDark ? '#3B9AE1' : '#2563EB'} bg={isDark ? 'rgba(59,154,225,0.13)' : 'rgba(37,99,235,0.08)'} border={isDark ? 'rgba(59,154,225,0.3)' : 'rgba(37,99,235,0.2)'} />
                        <Typography variant="h5" fontWeight={900} textAlign="center" sx={{ color: headingColor, fontSize: { xs: '1.3rem', md: '1.7rem' }, letterSpacing: '-0.02em', mb: 0.8 }}>
                            Hiring Partners
                        </Typography>
                        <Typography sx={{ color: subColor, textAlign: 'center', mb: 4, fontSize: '0.9rem' }}>
                            Top companies actively hiring GenZen Academy graduates
                        </Typography>
                        <Box sx={{ position: 'relative', overflow: 'hidden', mt: 2 }}>
                            {/* Left fade */}
                            <Box sx={{ position: 'absolute', top: 0, left: 0, bottom: 0, width: { xs: 40, md: 100 }, zIndex: 2, background: isDark ? 'linear-gradient(to right, #060D1E, transparent)' : 'linear-gradient(to right, #F0F4FF, transparent)', pointerEvents: 'none' }} />
                            {/* Right fade */}
                            <Box sx={{ position: 'absolute', top: 0, right: 0, bottom: 0, width: { xs: 40, md: 100 }, zIndex: 2, background: isDark ? 'linear-gradient(to left, #060D1E, transparent)' : 'linear-gradient(to left, #F0F4FF, transparent)', pointerEvents: 'none' }} />

                            <Box
                                component={motion.div}
                                animate={{ x: ['-50%', '0%'] }}
                                transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                                sx={{ display: 'flex', alignItems: 'center', gap: '18px', width: 'max-content', py: 2 }}
                            >
                                {[...logoPartners, ...logoPartners].map((partner, i) => (
                                    <Box
                                        key={i}
                                        sx={{
                                            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1.5,
                                            px: 3, py: 2.8, borderRadius: '18px',
                                            background: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.02)',
                                            border: `1.5px solid ${isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.05)'}`,
                                            backdropFilter: 'blur(12px)', minWidth: 150,
                                            boxShadow: isDark ? '0 4px 24px rgba(0,0,0,0.35)' : '0 4px 15px rgba(0,0,0,0.05)',
                                            transition: 'all 0.35s ease', cursor: 'pointer', flexShrink: 0,
                                            '&:hover': {
                                                transform: 'translateY(-8px) scale(1.05)',
                                                boxShadow: isDark ? `0 24px 48px rgba(0,0,0,0.5), 0 0 0 1.5px ${partner.color}60` : `0 15px 30px rgba(0,0,0,0.1), 0 0 0 1.5px ${partner.color}40`,
                                                borderColor: `${partner.color}70`,
                                                background: isDark ? 'rgba(255,255,255,0.09)' : 'rgba(0,0,0,0.04)',
                                            },
                                        }}
                                    >
                                        <Box sx={{ width: 80, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                            <Box component="img" src={partner.logo} alt={partner.name} sx={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
                                        </Box>
                                    </Box>
                                ))}
                            </Box>
                        </Box>
                    </Container>
                </Box>

                {/* ── FAQs ── */}
                <Container maxWidth="md" sx={{ mb: { xs: 6, md: 8 }, px: { xs: 2, sm: 3 } }}>
                    <SectionLabel emoji="❓" text="FAQs" color={isDark ? '#FBBF24' : '#D97706'} bg={isDark ? 'rgba(251,191,36,0.12)' : 'rgba(251,191,36,0.08)'} border={isDark ? 'rgba(251,191,36,0.28)' : 'rgba(251,191,36,0.22)'} />
                    <Typography variant="h5" fontWeight={900} textAlign="center" sx={{ color: headingColor, fontSize: { xs: '1.3rem', md: '1.7rem' }, letterSpacing: '-0.02em', mb: 4 }}>
                        Placement FAQs
                    </Typography>
                    {placementFaqs.map((faq, i) => (
                        <Accordion key={i} elevation={0} sx={{ mb: 1.5, border: `1px solid ${cardBorder}`, borderRadius: '12px !important', background: cardBg, backdropFilter: 'blur(16px)', '&:before': { display: 'none' }, '&.Mui-expanded': { borderColor: 'rgba(59,154,225,0.32)' }, transition: 'all 0.25s' }}>
                            <AccordionSummary expandIcon={<ExpandMoreIcon sx={{ color: '#3B9AE1' }} />}>
                                <Typography fontWeight={700} sx={{ color: headingColor, fontSize: '0.93rem' }}>{faq.q}</Typography>
                            </AccordionSummary>
                            <AccordionDetails>
                                <Typography sx={{ color: subColor, lineHeight: 1.75, fontSize: '0.88rem' }}>{faq.a}</Typography>
                            </AccordionDetails>
                        </Accordion>
                    ))}
                </Container>
            </Box>

            <EnquiryDialog open={open} onClose={() => setOpen(false)} title="Placement Counselling" />
        </Box>
    );
};

export default PlacementsPage;
