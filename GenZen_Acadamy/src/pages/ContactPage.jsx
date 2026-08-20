import { useState } from 'react';
import {
    Box, Container, Grid, Typography, TextField, MenuItem,
    Button, Paper, CircularProgress, Alert, Snackbar,
    Link, Divider, Chip, useTheme,
} from '@mui/material';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import InstagramIcon from '@mui/icons-material/Instagram';
import YouTubeIcon from '@mui/icons-material/YouTube';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { motion } from 'framer-motion';
import { sendEnquiryEmail } from '../services/emailService';
import { genzenGradient } from '../theme/theme';

const courseOptions = [
    'Full Stack Development',
    'Data Science',
    'Data Analytics',
    'Software Testing',
    'Other / Not Sure Yet',
];

const schema = yup.object({
    name: yup.string().min(2).required('Name is required'),
    phone: yup.string().matches(/^[6-9]\d{9}$/, 'Enter valid 10-digit number').required('Phone is required'),
    email: yup.string().email().required('Email is required'),
    course: yup.string().required('Please select a course'),
    message: yup.string().min(10, 'Message must be at least 10 characters'),
});

const inputSx = {
    '& .MuiOutlinedInput-root': {
        color: '#ffffff',
        background: 'rgba(255,255,255,0.05)',
        borderRadius: '12px',
        '& fieldset': { borderColor: 'rgba(255,255,255,0.14)' },
        '&:hover fieldset': { borderColor: 'rgba(59,154,225,0.5)' },
        '&.Mui-focused fieldset': { borderColor: '#3B9AE1', borderWidth: '1.5px' },
    },
    '& .MuiInputLabel-root': { color: 'rgba(255,255,255,0.5)' },
    '& .MuiInputLabel-root.Mui-focused': { color: '#3B9AE1' },
    '& .MuiSelect-icon': { color: 'rgba(255,255,255,0.5)' },
    '& .MuiFormHelperText-root': { color: '#F87171' },
};

const ContactPage = () => {
    const theme = useTheme();
    const isDark = theme.palette.mode === 'dark';
    const [loading, setLoading] = useState(false);
    const [snack, setSnack] = useState({ open: false, msg: '', severity: 'success' });

    const headingColor = isDark ? '#ffffff' : '#0D1B2A';
    const subColor = isDark ? 'rgba(255,255,255,0.58)' : 'rgba(13,27,42,0.6)';
    const cardBg = isDark ? 'linear-gradient(145deg, rgba(13,27,48,0.95) 0%, rgba(6,13,30,0.98) 100%)' : '#ffffff';
    const cardBorder = isDark ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.08)';
    const pageBg = isDark ? 'linear-gradient(135deg, #060D1E 0%, #0A1535 40%, #0D1B30 70%, #060D1E 100%)' : 'linear-gradient(135deg, #F0F4FF 0%, #EFF6FF 50%, #F5F0FF 100%)';
    const sectionBorderColor = isDark ? 'rgba(59,154,225,0.18)' : 'rgba(37,99,235,0.12)';

    const { control, handleSubmit, reset, formState: { errors } } = useForm({
        resolver: yupResolver(schema),
        defaultValues: { name: '', phone: '', email: '', course: '', message: '' },
    });

    const onSubmit = async (data) => {
        setLoading(true);
        try {
            await sendEnquiryEmail(data);
            setSnack({ open: true, msg: "Thanks! We've received your message and will contact you shortly.", severity: 'success' });
            reset();
        } catch {
            setSnack({ open: true, msg: 'Something went wrong. Please try again or call us directly.', severity: 'error' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box
            sx={{
                pt: { xs: 10, md: 12 },
                pb: { xs: 10, md: 14 },
                minHeight: '100vh',
                background: pageBg,
                position: 'relative',
                overflowX: 'hidden',
            }}
        >
            {/* Dot grid */}
            <Box sx={{
                position: 'fixed', inset: 0, pointerEvents: 'none',
                backgroundImage: 'radial-gradient(circle, rgba(59,154,225,0.15) 1px, transparent 1px)',
                backgroundSize: '28px 28px', opacity: 0.5, zIndex: 0,
            }} />
            {/* Glow orbs */}
            <Box sx={{ position: 'fixed', top: '5%', left: '5%', width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle, rgba(59,154,225,0.1) 0%, transparent 70%)', filter: 'blur(80px)', pointerEvents: 'none', zIndex: 0 }} />
            <Box sx={{ position: 'fixed', bottom: '10%', right: '5%', width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(124,58,237,0.1) 0%, transparent 70%)', filter: 'blur(80px)', pointerEvents: 'none', zIndex: 0 }} />

            <Box sx={{ position: 'relative', zIndex: 1 }}>

                {/* ─── HERO ─────────────────────────────── */}
                <Box sx={{
                    py: { xs: 5, md: 7 },
                    textAlign: 'center',
                    mb: { xs: 5, md: 7 },
                    borderBottom: `1px solid ${sectionBorderColor}`,
                    position: 'relative',
                    overflow: 'hidden',
                }}>
                    <Box sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(59,154,225,0.06) 0%, transparent 100%)', pointerEvents: 'none' }} />
                    <Container maxWidth="md" sx={{ position: 'relative', zIndex: 1 }}>
                        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }}>
                            <Chip
                                label="✉️ Contact Us"
                                sx={{
                                    background: isDark ? 'rgba(59,154,225,0.14)' : 'rgba(37,99,235,0.09)',
                                    color: isDark ? '#3B9AE1' : '#2563EB',
                                    fontWeight: 700, mb: 2, px: 2, fontSize: '0.82rem',
                                    border: isDark ? '1px solid rgba(59,154,225,0.32)' : '1px solid rgba(37,99,235,0.22)',
                                    borderRadius: '50px',
                                }}
                            />
                            <Typography
                                variant="h4"
                                sx={{
                                    color: headingColor,
                                    fontWeight: 900,
                                    mb: 1.5,
                                    fontSize: { xs: '1.5rem', sm: '2rem', md: '2.4rem' },
                                    letterSpacing: '-0.02em',
                                    lineHeight: 1.2,
                                }}
                            >
                                Get{' '}
                                <Box component="span" sx={{ background: genzenGradient, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                                    In Touch
                                </Box>
                            </Typography>
                            <Typography sx={{ color: subColor, fontSize: { xs: '0.9rem', md: '0.97rem' }, maxWidth: 460, mx: 'auto' }}>
                                Have questions? Our counsellors are ready to help you choose the right course.
                            </Typography>
                        </motion.div>
                    </Container>
                </Box>

                {/* ─── TWO-COLUMN LAYOUT ─────────────────── */}
                <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3, md: 4 } }}>
                    <Grid container spacing={{ xs: 3, md: 4 }} alignItems="flex-start">

                        {/* LEFT: Form */}
                        <Grid item xs={12} md={7}>
                            <motion.div initial={{ opacity: 0, x: -28 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
                                <Paper elevation={0} sx={{
                                    p: { xs: 3, sm: 4, md: 5 },
                                    borderRadius: '20px',
                                    border: `1px solid ${cardBorder}`,
                                    background: cardBg,
                                    backdropFilter: 'blur(24px)',
                                    boxShadow: isDark ? '0 20px 60px rgba(0,0,0,0.5)' : '0 6px 28px rgba(0,0,0,0.07)',
                                }}>
                                    <Typography variant="h6" fontWeight={800} sx={{ color: headingColor, mb: 0.5, fontSize: '1rem' }}>
                                        Send Us a Message
                                    </Typography>
                                    <Typography sx={{ color: subColor, fontSize: '0.86rem', mb: 3 }}>
                                        Fill out the form and our team will respond within 2 business hours.
                                    </Typography>

                                    {/* Row 1: Name + Phone */}
                                    <Box sx={{ display: 'flex', gap: 2, mb: 2.5, flexDirection: { xs: 'column', sm: 'row' } }}>
                                        <Controller name="name" control={control} render={({ field }) => (
                                            <TextField {...field} label="Full Name *" fullWidth
                                                error={!!errors.name} helperText={errors.name?.message} sx={inputSx} />
                                        )} />
                                        <Controller name="phone" control={control} render={({ field }) => (
                                            <TextField {...field} label="Phone Number *" fullWidth
                                                error={!!errors.phone} helperText={errors.phone?.message} sx={inputSx} />
                                        )} />
                                    </Box>

                                    {/* Row 2: Email */}
                                    <Box sx={{ mb: 2.5 }}>
                                        <Controller name="email" control={control} render={({ field }) => (
                                            <TextField {...field} label="Email Address *" fullWidth
                                                error={!!errors.email} helperText={errors.email?.message} sx={inputSx} />
                                        )} />
                                    </Box>

                                    {/* Row 3: Course */}
                                    <Box sx={{ mb: 2.5 }}>
                                        <Controller name="course" control={control} render={({ field }) => (
                                            <TextField
                                                {...field} label="Course Interested *" select fullWidth
                                                error={!!errors.course} helperText={errors.course?.message}
                                                sx={inputSx}
                                                SelectProps={{
                                                    MenuProps: {
                                                        PaperProps: {
                                                            sx: {
                                                                background: '#0D1B30',
                                                                border: '1px solid rgba(255,255,255,0.1)',
                                                                '& .MuiMenuItem-root': {
                                                                    color: '#ffffff',
                                                                    '&:hover': { background: 'rgba(59,154,225,0.15)' },
                                                                    '&.Mui-selected': { background: 'rgba(59,154,225,0.2)' },
                                                                },
                                                            },
                                                        },
                                                    },
                                                }}
                                            >
                                                {courseOptions.map((c) => (
                                                    <MenuItem key={c} value={c}>{c}</MenuItem>
                                                ))}
                                            </TextField>
                                        )} />
                                    </Box>

                                    {/* Row 4: Message */}
                                    <Box sx={{ mb: 3 }}>
                                        <Controller name="message" control={control} render={({ field }) => (
                                            <TextField {...field} label="Your Message *" fullWidth multiline rows={4}
                                                error={!!errors.message} helperText={errors.message?.message} sx={inputSx} />
                                        )} />
                                    </Box>

                                    {/* Submit */}
                                    <Button
                                        fullWidth size="large"
                                        onClick={handleSubmit(onSubmit)}
                                        disabled={loading}
                                        id="contact-form-submit"
                                        sx={{
                                            background: genzenGradient,
                                            color: '#fff',
                                            fontWeight: 800,
                                            py: 1.6,
                                            fontSize: '1rem',
                                            borderRadius: '50px',
                                            boxShadow: '0 6px 24px rgba(37,99,235,0.35)',
                                            '&:hover': { opacity: 0.9, transform: 'translateY(-2px)', boxShadow: '0 10px 32px rgba(37,99,235,0.5)' },
                                            transition: 'all 0.3s',
                                            '&:disabled': { opacity: 0.6 },
                                        }}
                                    >
                                        {loading ? <CircularProgress size={22} color="inherit" /> : 'Send Message →'}
                                    </Button>
                                </Paper>
                            </motion.div>
                        </Grid>

                        {/* RIGHT: Info + Map + CTA */}
                        <Grid item xs={12} md={5}>
                            <motion.div initial={{ opacity: 0, x: 28 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.18, duration: 0.6 }}>

                                {/* Contact Info Card */}
                                <Paper elevation={0} sx={{
                                    p: { xs: 3, md: 4 },
                                    borderRadius: '20px',
                                    border: '1px solid rgba(255,255,255,0.08)',
                                    background: 'linear-gradient(145deg, rgba(13,27,48,0.95) 0%, rgba(6,13,30,0.98) 100%)',
                                    backdropFilter: 'blur(24px)',
                                    boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
                                    mb: 3,
                                }}>
                                    <Typography variant="h6" fontWeight={800} sx={{ color: headingColor, mb: 3, fontSize: '1rem' }}>
                                        Contact Information
                                    </Typography>

                                    {[
                                        { Icon: LocationOnIcon, color: '#3B9AE1', label: 'Our Location', content: '123 Tech Hub, IT Park Road, Chennai, Tamil Nadu – 600 001' },
                                        { Icon: PhoneIcon, color: '#F97316', label: 'Call Us (Click to Call)', content: '+91 98765 43210', href: 'tel:+919876543210' },
                                        { Icon: EmailIcon, color: '#7C3AED', label: 'Email Us', content: 'info@genzenacademy.in', href: 'mailto:info@genzenacademy.in' },
                                        { Icon: AccessTimeIcon, color: '#D6249F', label: 'Working Hours', content: 'Mon–Sat: 9 AM – 8 PM\nSun: 10 AM – 4 PM' },
                                    ].map(({ Icon, color, content, href, label }, idx) => (
                                        <Box key={idx} sx={{ display: 'flex', gap: 2, mb: idx < 3 ? 3 : 0, alignItems: 'flex-start' }}>
                                            <Box sx={{
                                                width: 42, height: 42, borderRadius: '12px',
                                                background: `${color}18`, border: `1px solid ${color}28`,
                                                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                                            }}>
                                                <Icon sx={{ color, fontSize: 20 }} />
                                            </Box>
                                            <Box>
                                                <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.38)', textTransform: 'uppercase', fontSize: '0.68rem', letterSpacing: '0.06em', display: 'block', mb: 0.3 }}>
                                                    {label}
                                                </Typography>
                                                {href ? (
                                                    <Link href={href} sx={{ color: '#fff', fontWeight: 600, textDecoration: 'none', fontSize: '0.93rem', '&:hover': { color: '#3B9AE1' }, transition: 'color 0.2s' }}>
                                                        {content}
                                                    </Link>
                                                ) : (
                                                    <Typography variant="body2" sx={{ color: '#fff', fontWeight: 600, whiteSpace: 'pre-line', lineHeight: 1.65, fontSize: '0.93rem' }}>
                                                        {content}
                                                    </Typography>
                                                )}
                                            </Box>
                                        </Box>
                                    ))}

                                    <Divider sx={{ my: 3, borderColor: 'rgba(255,255,255,0.08)' }} />

                                    <Typography variant="subtitle2" fontWeight={800} mb={2} sx={{ color: 'rgba(255,255,255,0.8)' }}>
                                        Follow Us
                                    </Typography>
                                    <Box sx={{ display: 'flex', gap: 1.5 }}>
                                        {[
                                            { Icon: LinkedInIcon, color: '#0077B5' },
                                            { Icon: InstagramIcon, color: '#E1306C' },
                                            { Icon: YouTubeIcon, color: '#FF0000' },
                                        ].map(({ Icon, color }, idx) => (
                                            <Box key={idx} component="a" href="#" sx={{
                                                width: 40, height: 40, borderRadius: '10px',
                                                background: `${color}18`, border: `1px solid ${color}28`,
                                                display: 'flex', alignItems: 'center', justifyContent: 'center', color,
                                                transition: 'all 0.25s',
                                                '&:hover': { background: color, color: '#fff', transform: 'scale(1.12)', boxShadow: `0 6px 16px ${color}50` },
                                            }}>
                                                <Icon fontSize="small" />
                                            </Box>
                                        ))}
                                    </Box>
                                </Paper>

                                {/* Map Placeholder */}
                                <Paper elevation={0} sx={{
                                    p: 3, borderRadius: '18px',
                                    border: '1px solid rgba(59,154,225,0.15)',
                                    background: 'rgba(59,154,225,0.05)',
                                    backdropFilter: 'blur(16px)',
                                    textAlign: 'center',
                                    mb: 3,
                                }}>
                                    <Typography fontSize="1.8rem" mb={1}>📍</Typography>
                                    <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.55)', mb: 2, fontSize: '0.88rem' }}>
                                        GenZen Academy, 123 Tech Hub, IT Park, Chennai
                                    </Typography>
                                    <Button href="https://maps.google.com" target="_blank" variant="outlined" size="small"
                                        sx={{ borderRadius: '50px', borderColor: 'rgba(59,154,225,0.4)', color: '#3B9AE1', fontSize: '0.82rem', '&:hover': { borderColor: '#3B9AE1', background: 'rgba(59,154,225,0.1)' } }}>
                                        Open in Google Maps
                                    </Button>
                                </Paper>

                                {/* Call Banner */}
                                <Box sx={{ p: 3.5, borderRadius: '18px', background: genzenGradient, textAlign: 'center', boxShadow: '0 10px 30px rgba(37,99,235,0.3)' }}>
                                    <Typography sx={{ color: '#fff', fontWeight: 800, mb: 1.5, fontSize: '1rem' }}>
                                        Prefer to talk? Call us now!
                                    </Typography>
                                    <Button href="tel:+919876543210"
                                        sx={{ background: '#fff', color: '#0A1F5C', fontWeight: 800, px: 3, py: 1, borderRadius: '50px', boxShadow: '0 4px 12px rgba(0,0,0,0.2)', '&:hover': { background: '#F0F4FF', transform: 'translateY(-2px)' }, transition: 'all 0.25s' }}>
                                        📞 +91 98765 43210
                                    </Button>
                                </Box>
                            </motion.div>
                        </Grid>

                    </Grid>
                </Container>
            </Box>

            <Snackbar open={snack.open} autoHideDuration={8000} onClose={() => setSnack((s) => ({ ...s, open: false }))} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
                <Alert severity={snack.severity} variant="filled" onClose={() => setSnack((s) => ({ ...s, open: false }))}>
                    {snack.msg}
                </Alert>
            </Snackbar>
        </Box>
    );
};

export default ContactPage;
