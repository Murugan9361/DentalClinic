import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
    AppBar, Toolbar, Box, Button, IconButton, Drawer, List,
    ListItemButton, ListItemText, Divider, useTheme, useMediaQuery,
    Tooltip, alpha, Container
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import LightModeIcon from '@mui/icons-material/LightMode';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import GenZenLogo from './GenZenLogo';
import EnquiryDialog from './EnquiryDialog';
import { genzenGradient } from '../theme/theme';

const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Courses', path: '/courses' },
    { label: 'About', path: '/about' },
    { label: 'Placements', path: '/placements' },
    { label: 'Contact', path: '/contact' },
];

const Navbar = ({ toggleTheme, mode }) => {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));
    const [drawerOpen, setDrawerOpen] = useState(false);
    const [demoOpen, setDemoOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();
    const isDark = mode === 'dark';

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleNav = (path) => {
        navigate(path);
        setDrawerOpen(false);
    };

    const isActive = (path) =>
        path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

    // All pages now have dark backgrounds — always use light text in dark mode
    const isOverDarkBg = isDark || !scrolled && location.pathname === '/';

    return (
        <>
            <AppBar
                position="fixed"
                elevation={0}
                sx={{
                    zIndex: (theme) => theme.zIndex.drawer + 1,
                    background: scrolled
                        ? (isDark ? alpha('#060D1E', 0.96) : alpha('#ffffff', 0.96))
                        : (isDark ? alpha('#060D1E', 0.82) : alpha('#0A1F5C', 0.4)),
                    backdropFilter: 'blur(16px)',
                    borderBottom: `1px solid ${scrolled
                        ? (isDark ? 'rgba(59,154,225,0.2)' : 'rgba(37,99,235,0.15)')
                        : 'rgba(255,255,255,0.08)'
                        }`,
                    boxShadow: scrolled
                        ? (isDark ? '0 10px 30px rgba(0,0,0,0.5)' : '0 10px 30px rgba(37,99,235,0.06)')
                        : 'none',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                }}
            >
                <Container maxWidth="xl" disableGutters>
                    <Toolbar
                        sx={{
                            px: { xs: 2, sm: 3, md: 4 },
                            py: 0.5,
                            height: { xs: 68, md: 76 },
                            position: 'relative',
                            alignItems: 'center',
                            display: 'flex',
                            justifyContent: 'space-between',
                        }}
                    >
                        {/* Brand Logo — Left */}
                        <Box
                            sx={{
                                cursor: 'pointer',
                                flexShrink: 0,
                                display: 'flex',
                                alignItems: 'center',
                                zIndex: 2,
                            }}
                            onClick={() => handleNav('/')}
                        >
                            <GenZenLogo compact={isMobile} size={isMobile ? 'sm' : 'md'} lightText={isDark} />
                        </Box>

                        {/* Desktop Links — Absolute Center */}
                        {!isMobile && (
                            <Box
                                sx={{
                                    position: 'absolute',
                                    left: '50%',
                                    transform: 'translateX(-50%)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 0.5,
                                    zIndex: 1,
                                }}
                            >
                                {navLinks.map((link) => {
                                    const active = isActive(link.path);
                                    return (
                                        <Button
                                            key={link.path}
                                            onClick={() => handleNav(link.path)}
                                            disableRipple
                                            sx={{
                                                color: active
                                                    ? '#3B9AE1'
                                                    : (isDark ? 'rgba(255,255,255,0.88)' : (scrolled ? '#0D1B2A' : 'rgba(255,255,255,0.92)')),
                                                fontWeight: active ? 800 : 600,
                                                fontSize: '0.92rem',
                                                px: 2,
                                                py: 0.8,
                                                minWidth: 'auto',
                                                borderRadius: '24px',
                                                position: 'relative',
                                                transition: 'all 0.2s ease',
                                                '&:hover': {
                                                    background: (isDark || !scrolled) ? 'rgba(255,255,255,0.1)' : 'rgba(37,99,235,0.06)',
                                                    color: (isDark || !scrolled) ? '#ffffff' : '#2563EB',
                                                },
                                                '&::after': active
                                                    ? {
                                                        content: '""',
                                                        position: 'absolute',
                                                        bottom: 2,
                                                        left: '50%',
                                                        transform: 'translateX(-50%)',
                                                        width: 22,
                                                        height: 3,
                                                        background: genzenGradient,
                                                        borderRadius: 4,
                                                    }
                                                    : {},
                                            }}
                                        >
                                            {link.label}
                                        </Button>
                                    );
                                })}
                            </Box>
                        )}

                        {/* Controls & CTA — Right */}
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, zIndex: 2 }}>
                            <Tooltip title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}>
                                <IconButton
                                    onClick={toggleTheme}
                                    sx={{
                                        color: isDark ? '#FBBF24' : (scrolled ? '#2563EB' : '#FBBF24'),
                                        background: isDark ? 'rgba(251,191,36,0.12)' : (scrolled ? 'rgba(37,99,235,0.08)' : 'rgba(255,255,255,0.1)'),
                                        border: `1px solid ${isDark ? 'rgba(251,191,36,0.25)' : (scrolled ? 'rgba(37,99,235,0.15)' : 'rgba(255,255,255,0.2)')}`,
                                        p: 1,
                                        '&:hover': {
                                            background: isDark ? 'rgba(251,191,36,0.22)' : 'rgba(37,99,235,0.15)',
                                            transform: 'scale(1.05)',
                                        },
                                        transition: 'all 0.2s',
                                    }}
                                >
                                    {isDark ? <LightModeIcon fontSize="small" /> : <DarkModeIcon fontSize="small" />}
                                </IconButton>
                            </Tooltip>

                            {!isMobile && (
                                <Button
                                    onClick={() => setDemoOpen(true)}
                                    sx={{
                                        background: genzenGradient,
                                        color: '#ffffff',
                                        fontWeight: 700,
                                        fontSize: '0.9rem',
                                        px: 3,
                                        py: 1.1,
                                        borderRadius: '50px',
                                        boxShadow: '0 4px 18px rgba(37,99,235,0.35)',
                                        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                                        '&:hover': {
                                            transform: 'translateY(-2px)',
                                            boxShadow: '0 8px 25px rgba(214,36,159,0.45)',
                                            filter: 'brightness(1.08)',
                                        },
                                    }}
                                >
                                    Book Free Demo
                                </Button>
                            )}

                            {isMobile && (
                                <IconButton
                                    onClick={() => setDrawerOpen(true)}
                                    sx={{
                                        color: isDark ? '#ffffff' : (scrolled ? '#0D1B2A' : '#ffffff'),
                                        background: isDark ? 'rgba(255,255,255,0.12)' : (scrolled ? 'rgba(0,0,0,0.05)' : 'rgba(255,255,255,0.12)'),
                                        ml: 0.5,
                                    }}
                                >
                                    <MenuIcon />
                                </IconButton>
                            )}
                        </Box>
                    </Toolbar>
                </Container>
            </AppBar>

            {/* Mobile Navigation Drawer */}
            <Drawer
                anchor="right"
                open={drawerOpen}
                onClose={() => setDrawerOpen(false)}
                PaperProps={{
                    sx: {
                        width: { xs: '85vw', sm: 320 },
                        background: isDark ? '#060D1E' : '#ffffff',
                        p: 3,
                        display: 'flex',
                        flexDirection: 'column',
                    },
                }}
            >
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                    <GenZenLogo compact size="sm" lightText={isDark} />
                    <IconButton onClick={() => setDrawerOpen(false)} sx={{ color: isDark ? '#fff' : 'text.primary' }}>
                        <CloseIcon />
                    </IconButton>
                </Box>
                <Divider sx={{ mb: 2, opacity: 0.5 }} />

                <List sx={{ flexGrow: 1 }}>
                    {navLinks.map((link) => {
                        const active = isActive(link.path);
                        return (
                            <ListItemButton
                                key={link.path}
                                onClick={() => handleNav(link.path)}
                                selected={active}
                                sx={{
                                    borderRadius: 3,
                                    mb: 1,
                                    py: 1.2,
                                    px: 2,
                                    '&.Mui-selected': {
                                        background: isDark ? 'rgba(59,154,225,0.15)' : 'rgba(37,99,235,0.1)',
                                        color: isDark ? '#3B9AE1' : '#2563EB',
                                        borderLeft: '4px solid #2563EB',
                                    },
                                }}
                            >
                                <ListItemText
                                    primary={link.label}
                                    primaryTypographyProps={{
                                        fontWeight: active ? 700 : 500,
                                        fontSize: '1rem',
                                    }}
                                />
                            </ListItemButton>
                        );
                    })}
                </List>

                <Box sx={{ mt: 'auto', pt: 2 }}>
                    <Button
                        fullWidth
                        onClick={() => {
                            setDemoOpen(true);
                            setDrawerOpen(false);
                        }}
                        sx={{
                            background: genzenGradient,
                            color: '#fff',
                            fontWeight: 700,
                            py: 1.5,
                            borderRadius: '50px',
                            boxShadow: '0 6px 20px rgba(37,99,235,0.3)',
                        }}
                    >
                        Book Free Demo
                    </Button>
                </Box>
            </Drawer>

            <EnquiryDialog open={demoOpen} onClose={() => setDemoOpen(false)} title="Book Your Free Demo" />
        </>
    );
};

export default Navbar;


