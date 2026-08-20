import {
    Box, Container, Grid, Typography, IconButton, Divider, Link,
    useTheme,
} from '@mui/material';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import InstagramIcon from '@mui/icons-material/Instagram';
import YouTubeIcon from '@mui/icons-material/YouTube';
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import { useNavigate } from 'react-router-dom';
import { genzenGradient } from '../theme/theme';

const courseLinks = [
    { label: 'Full Stack Development', path: '/courses/full-stack-development' },
    { label: 'Data Science', path: '/courses/data-science' },
    { label: 'Data Analytics', path: '/courses/data-analytics' },
    { label: 'Software Testing', path: '/courses/software-testing' },
];

const quickLinks = [
    { label: 'Home', path: '/' },
    { label: 'Courses', path: '/courses' },
    { label: 'About Us', path: '/about' },
    { label: 'Placements', path: '/placements' },
    { label: 'Contact', path: '/contact' },
];

const socials = [
    { Icon: LinkedInIcon, href: '#', label: 'LinkedIn', color: '#0077B5' },
    { Icon: InstagramIcon, href: '#', label: 'Instagram', color: '#E1306C' },
    { Icon: YouTubeIcon, href: '#', label: 'YouTube', color: '#FF0000' },
    { Icon: FacebookIcon, href: '#', label: 'Facebook', color: '#1877F2' },
    { Icon: TwitterIcon, href: '#', label: 'Twitter/X', color: '#1DA1F2' },
];

const Footer = () => {
    const navigate = useNavigate();
    const theme = useTheme();
    const isDark = theme.palette.mode === 'dark';

    return (
        <Box
            component="footer"
            sx={{
                background: isDark
                    ? 'linear-gradient(180deg, #060D1E 0%, #0A1F5C 100%)'
                    : 'linear-gradient(180deg, #0A1F5C 0%, #060D1E 100%)',
                color: '#fff',
                pt: 8,
                pb: 4,
                mt: 'auto',
            }}
        >
            <Container maxWidth="lg">
                <Grid container spacing={5}>
                    {/* Brand Column */}
                    <Grid item xs={12} md={4}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                            <Box sx={{ width: 48, height: 48, borderRadius: '50%', background: 'linear-gradient(135deg,#0A1F5C,#7C3AED,#F97316)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <Typography sx={{ fontFamily: "'Outfit',sans-serif", fontWeight: 900, fontSize: 18, color: '#fff' }}>GZ</Typography>
                            </Box>
                            <Box>
                                <Box sx={{ display: 'flex', gap: 0.3 }}>
                                    <Typography sx={{ fontFamily: "'Outfit',sans-serif", fontWeight: 800, fontSize: 24, color: '#fff', lineHeight: 1 }}>Gen</Typography>
                                    <Typography sx={{ fontFamily: "'Outfit',sans-serif", fontWeight: 800, fontSize: 24, background: 'linear-gradient(90deg,#D6249F,#F97316)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', lineHeight: 1 }}>Zen</Typography>
                                </Box>
                                <Typography sx={{ fontFamily: "'Outfit',sans-serif", fontWeight: 600, fontSize: 11, letterSpacing: '0.18em', color: 'rgba(255,255,255,0.7)', lineHeight: 1.2 }}>ACADEMY</Typography>
                            </Box>
                        </Box>
                        <Typography
                            variant="body2"
                            sx={{ color: 'rgba(255,255,255,0.7)', mt: 2, mb: 3, lineHeight: 1.8, maxWidth: 320 }}
                        >
                            Empowering Future Tech Professionals through industry-aligned training, hands-on projects,
                            and dedicated placement support. Join 1,500+ successful alumni.
                        </Typography>
                        {/* Social Icons */}
                        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                            {socials.map(({ Icon, href, label, color }) => (
                                <IconButton
                                    key={label}
                                    href={href}
                                    aria-label={label}
                                    size="small"
                                    sx={{
                                        background: 'rgba(255,255,255,0.08)',
                                        color: '#fff',
                                        '&:hover': {
                                            background: color,
                                            transform: 'translateY(-2px)',
                                        },
                                        transition: 'all 0.2s',
                                    }}
                                >
                                    <Icon fontSize="small" />
                                </IconButton>
                            ))}
                        </Box>
                    </Grid>

                    {/* Quick Links */}
                    <Grid item xs={6} md={2}>
                        <Typography variant="subtitle1" fontWeight={700} sx={{ mb: 2, color: '#FBBF24' }}>
                            Quick Links
                        </Typography>
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                            {quickLinks.map((link) => (
                                <Link
                                    key={link.path}
                                    component="button"
                                    onClick={() => navigate(link.path)}
                                    sx={{
                                        color: 'rgba(255,255,255,0.7)',
                                        textDecoration: 'none',
                                        textAlign: 'left',
                                        fontSize: '0.9rem',
                                        cursor: 'pointer',
                                        background: 'none',
                                        border: 'none',
                                        p: 0,
                                        '&:hover': { color: '#fff' },
                                        transition: 'color 0.2s',
                                    }}
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </Box>
                    </Grid>

                    {/* Courses */}
                    <Grid item xs={6} md={3}>
                        <Typography variant="subtitle1" fontWeight={700} sx={{ mb: 2, color: '#FBBF24' }}>
                            Our Courses
                        </Typography>
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                            {courseLinks.map((link) => (
                                <Link
                                    key={link.path}
                                    component="button"
                                    onClick={() => navigate(link.path)}
                                    sx={{
                                        color: 'rgba(255,255,255,0.7)',
                                        textDecoration: 'none',
                                        textAlign: 'left',
                                        fontSize: '0.9rem',
                                        cursor: 'pointer',
                                        background: 'none',
                                        border: 'none',
                                        p: 0,
                                        '&:hover': { color: '#fff' },
                                        transition: 'color 0.2s',
                                    }}
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </Box>
                    </Grid>

                    {/* Contact */}
                    <Grid item xs={12} md={3}>
                        <Typography variant="subtitle1" fontWeight={700} sx={{ mb: 2, color: '#FBBF24' }}>
                            Contact Us
                        </Typography>
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                            <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
                                <LocationOnIcon sx={{ color: 'rgba(255,255,255,0.6)', fontSize: 18, mt: 0.2, flexShrink: 0 }} />
                                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', lineHeight: 1.6 }}>
                                    123 Tech Hub, IT Park Road,<br />Chennai, Tamil Nadu – 600 001
                                </Typography>
                            </Box>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                <PhoneIcon sx={{ color: 'rgba(255,255,255,0.6)', fontSize: 18 }} />
                                <Link href="tel:+919876543210" sx={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none', fontSize: '0.9rem', '&:hover': { color: '#fff' } }}>
                                    +91 98765 43210
                                </Link>
                            </Box>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                <EmailIcon sx={{ color: 'rgba(255,255,255,0.6)', fontSize: 18 }} />
                                <Link href="mailto:info@genzenacademy.in" sx={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none', fontSize: '0.9rem', '&:hover': { color: '#fff' } }}>
                                    info@genzenacademy.in
                                </Link>
                            </Box>
                        </Box>
                    </Grid>
                </Grid>

                <Divider sx={{ my: 4, borderColor: 'rgba(255,255,255,0.1)' }} />

                <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, justifyContent: 'space-between', alignItems: 'center', gap: 2 }}>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.5)', textAlign: 'center' }}>
                        © {new Date().getFullYear()} GenZen Academy. All rights reserved.
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 3 }}>
                        {['Privacy Policy', 'Terms of Service', 'Refund Policy'].map((item) => (
                            <Link
                                key={item}
                                href="#"
                                sx={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.78rem', textDecoration: 'none', '&:hover': { color: '#fff' } }}
                            >
                                {item}
                            </Link>
                        ))}
                    </Box>
                </Box>
            </Container>
        </Box>
    );
};

export default Footer;
