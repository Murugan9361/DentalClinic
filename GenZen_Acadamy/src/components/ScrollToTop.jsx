import { useState, useEffect } from 'react';
import { Fab, Zoom } from '@mui/material';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import { genzenGradient } from '../theme/theme';

const ScrollToTop = () => {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const handleScroll = () => setVisible(window.scrollY > 400);
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <Zoom in={visible}>
            <Fab
                onClick={() => window.scrollTo(0, 0)}
                sx={{
                    position: 'fixed',
                    bottom: 24,
                    right: 24,
                    background: genzenGradient,
                    color: '#fff',
                    zIndex: 1300,
                    '&:hover': { transform: 'translateY(-3px)', opacity: 0.9 },
                    transition: 'all 0.3s',
                }}
                aria-label="scroll to top"
                id="scroll-to-top-fab"
            >
                <KeyboardArrowUpIcon />
            </Fab>
        </Zoom>
    );
};

export default ScrollToTop;
