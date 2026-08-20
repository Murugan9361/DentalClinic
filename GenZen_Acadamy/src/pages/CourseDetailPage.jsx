import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
    Box, Container, Typography, Grid, Chip, Button, Paper,
    Stepper, Step, StepLabel, StepContent, List, ListItem,
    ListItemText, ListItemIcon, useTheme, Skeleton,
} from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import WorkIcon from '@mui/icons-material/Work';
import { motion } from 'framer-motion';
import courses from '../data/courses';
import EnquiryDialog from '../components/EnquiryDialog';
import { genzenGradient } from '../theme/theme';

const CourseDetailPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const theme = useTheme();
    const isDark = theme.palette.mode === 'dark';
    const [enrollOpen, setEnrollOpen] = useState(false);
    const [activeStep, setActiveStep] = useState(0);

    const course = courses.find((c) => c.id === id);

    if (!course) {
        return (
            <Box sx={{ pt: 14, pb: 12 }}>
                <Container maxWidth="md">
                    <Typography variant="h4" textAlign="center" gutterBottom>Course Not Found</Typography>
                    <Box textAlign="center">
                        <Button onClick={() => navigate('/courses')} startIcon={<ArrowBackIcon />}>
                            Back to Courses
                        </Button>
                    </Box>
                </Container>
            </Box>
        );
    }

    return (
        <Box sx={{ pt: { xs: 10, md: 12 }, pb: 12 }}>
            {/* Hero Banner */}
            <Box
                sx={{
                    background: isDark
                        ? `linear-gradient(135deg, #060D1E, #0A1F5C)`
                        : `linear-gradient(135deg, #0A1F5C, ${course.badgeColor}44)`,
                    py: { xs: 6, md: 10 },
                    mb: 6,
                }}
            >
                <Container maxWidth="lg">
                    <Button
                        startIcon={<ArrowBackIcon />}
                        onClick={() => navigate('/courses')}
                        sx={{ color: 'rgba(255,255,255,0.7)', mb: 3, '&:hover': { color: '#fff' } }}
                    >
                        All Courses
                    </Button>
                    <Grid container spacing={4} alignItems="center">
                        <Grid item xs={12} md={8}>
                            <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}>
                                <Typography fontSize="3.5rem" mb={1}>{course.icon}</Typography>
                                <Chip
                                    label={course.badge}
                                    sx={{ background: `${course.badgeColor}25`, color: course.badgeColor, fontWeight: 700, mb: 2 }}
                                />
                                <Typography
                                    variant="h2"
                                    sx={{ color: '#fff', fontWeight: 900, mb: 2, fontSize: { xs: '2rem', md: '2.8rem' } }}
                                >
                                    {course.title}
                                </Typography>
                                <Typography sx={{ color: 'rgba(255,255,255,0.8)', fontSize: '1.05rem', mb: 3, lineHeight: 1.7 }}>
                                    {course.description}
                                </Typography>
                                <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                                    {[
                                        { label: `⏱ ${course.duration}` },
                                        { label: `💰 ${course.fee}` },
                                        { label: `📊 ${course.level}` },
                                    ].map(({ label }) => (
                                        <Chip key={label} label={label} sx={{ background: 'rgba(255,255,255,0.12)', color: '#fff', fontWeight: 600 }} />
                                    ))}
                                </Box>
                            </motion.div>
                        </Grid>
                        <Grid item xs={12} md={4}>
                            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                                <Paper
                                    sx={{
                                        p: 3,
                                        borderRadius: 3,
                                        background: 'rgba(255,255,255,0.1)',
                                        backdropFilter: 'blur(20px)',
                                        border: '1px solid rgba(255,255,255,0.2)',
                                    }}
                                >
                                    <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                                        Enroll Now — {course.fee}
                                    </Typography>
                                    <Button
                                        fullWidth
                                        onClick={() => setEnrollOpen(true)}
                                        sx={{
                                            background: genzenGradient,
                                            color: '#fff',
                                            fontWeight: 700,
                                            py: 1.4,
                                            borderRadius: '50px',
                                            mb: 1.5,
                                            '&:hover': { opacity: 0.9 },
                                        }}
                                    >
                                        Enroll Now
                                    </Button>
                                    <Button
                                        fullWidth
                                        variant="outlined"
                                        onClick={() => setEnrollOpen(true)}
                                        sx={{ color: '#fff', borderColor: 'rgba(255,255,255,0.4)', borderRadius: '50px', '&:hover': { borderColor: '#fff', background: 'rgba(255,255,255,0.06)' } }}
                                    >
                                        Book Free Demo
                                    </Button>
                                </Paper>
                            </motion.div>
                        </Grid>
                    </Grid>
                </Container>
            </Box>

            <Container maxWidth="lg">
                <Grid container spacing={5}>
                    {/* Left: Curriculum Stepper */}
                    <Grid item xs={12} md={7}>
                        <Typography variant="h4" fontWeight={800} gutterBottom>
                            Complete Curriculum
                        </Typography>
                        <Typography color="text.secondary" sx={{ mb: 4, lineHeight: 1.7 }}>
                            {course.modules.length} comprehensive modules designed to take you from beginner to job-ready.
                        </Typography>

                        <Stepper orientation="vertical" nonLinear activeStep={activeStep}>
                            {course.modules.map((mod, index) => (
                                <Step key={mod.title} expanded>
                                    <StepLabel
                                        onClick={() => setActiveStep(index)}
                                        sx={{ cursor: 'pointer', '& .MuiStepLabel-label': { fontWeight: 700, fontSize: '1rem' } }}
                                        StepIconProps={{
                                            sx: {
                                                color: course.badgeColor,
                                                '& .MuiStepIcon-text': { fill: '#fff' },
                                            },
                                        }}
                                    >
                                        {mod.title}
                                    </StepLabel>
                                    <StepContent>
                                        <List dense>
                                            {mod.topics.map((topic) => (
                                                <ListItem key={topic} sx={{ py: 0.3, px: 0 }}>
                                                    <ListItemIcon sx={{ minWidth: 28 }}>
                                                        <CheckCircleIcon sx={{ fontSize: 16, color: course.badgeColor }} />
                                                    </ListItemIcon>
                                                    <ListItemText
                                                        primary={topic}
                                                        primaryTypographyProps={{ fontSize: '0.9rem', color: 'text.secondary' }}
                                                    />
                                                </ListItem>
                                            ))}
                                        </List>
                                    </StepContent>
                                </Step>
                            ))}
                        </Stepper>
                    </Grid>

                    {/* Right: Skills, Outcomes, Jobs */}
                    <Grid item xs={12} md={5}>
                        {/* All Skills */}
                        <Paper elevation={0} sx={{ p: 3, mb: 3, borderRadius: 3, border: `1px solid ${isDark ? 'rgba(255,255,255,0.08)' : 'rgba(37,99,235,0.1)'}` }}>
                            <Typography variant="h6" fontWeight={700} gutterBottom>🛠 Skills You'll Master</Typography>
                            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                                {course.skills.map((s) => (
                                    <Chip key={s} label={s} size="small" sx={{ background: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(37,99,235,0.07)', fontSize: '0.8rem' }} />
                                ))}
                            </Box>
                        </Paper>

                        {/* Outcomes */}
                        <Paper elevation={0} sx={{ p: 3, mb: 3, borderRadius: 3, border: `1px solid ${isDark ? 'rgba(255,255,255,0.08)' : 'rgba(37,99,235,0.1)'}` }}>
                            <Typography variant="h6" fontWeight={700} gutterBottom>🎯 Learning Outcomes</Typography>
                            <List dense>
                                {course.outcomes.map((o) => (
                                    <ListItem key={o} sx={{ px: 0, py: 0.5 }}>
                                        <ListItemIcon sx={{ minWidth: 30 }}>
                                            <CheckCircleIcon sx={{ fontSize: 18, color: '#2563EB' }} />
                                        </ListItemIcon>
                                        <ListItemText primary={o} primaryTypographyProps={{ fontSize: '0.9rem', color: 'text.secondary' }} />
                                    </ListItem>
                                ))}
                            </List>
                        </Paper>

                        {/* Career Roles */}
                        <Paper elevation={0} sx={{ p: 3, borderRadius: 3, border: `1px solid ${isDark ? 'rgba(255,255,255,0.08)' : 'rgba(37,99,235,0.1)'}` }}>
                            <Typography variant="h6" fontWeight={700} gutterBottom>
                                <WorkIcon sx={{ fontSize: 20, mr: 0.5, verticalAlign: 'middle' }} />
                                Career Opportunities
                            </Typography>
                            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                                {course.jobs.map((j) => (
                                    <Chip
                                        key={j}
                                        label={j}
                                        sx={{
                                            background: `${course.badgeColor}15`,
                                            color: course.badgeColor,
                                            fontWeight: 700,
                                            fontSize: '0.82rem',
                                        }}
                                    />
                                ))}
                            </Box>
                        </Paper>

                        <Box sx={{ mt: 3 }}>
                            <Button
                                fullWidth
                                size="large"
                                onClick={() => setEnrollOpen(true)}
                                sx={{
                                    background: genzenGradient,
                                    color: '#fff',
                                    fontWeight: 700,
                                    py: 1.5,
                                    borderRadius: '50px',
                                    fontSize: '1rem',
                                    '&:hover': { opacity: 0.9, transform: 'translateY(-2px)' },
                                    transition: 'all 0.3s',
                                }}
                            >
                                Enroll in {course.title} →
                            </Button>
                        </Box>
                    </Grid>
                </Grid>
            </Container>

            <EnquiryDialog open={enrollOpen} onClose={() => setEnrollOpen(false)} title={`Enroll in ${course.title}`} />
        </Box>
    );
};

export default CourseDetailPage;
