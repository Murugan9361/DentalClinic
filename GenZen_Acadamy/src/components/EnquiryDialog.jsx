import { useState } from 'react';
import {
    Dialog, DialogContent, DialogActions,
    Box, Typography, TextField, MenuItem, Button, IconButton,
    Alert, Snackbar, CircularProgress, useTheme, useMediaQuery,
    Link,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import SchoolIcon from '@mui/icons-material/School';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { sendEnquiryEmail } from '../services/emailService';
import { genzenGradient } from '../theme/theme';

const courses = [
    'Full Stack Development',
    'Data Science',
    'Data Analytics',
    'Software Testing',
];

const schema = yup.object({
    name: yup.string().min(2, 'Name must be at least 2 characters').required('Name is required'),
    email: yup.string().email('Enter a valid email').required('Email is required'),
    phone: yup
        .string()
        .matches(/^[6-9]\d{9}$/, 'Enter a valid 10-digit Indian mobile number')
        .required('Phone is required'),
    course: yup.string().required('Please select a course'),
    message: yup.string(),
});

const EnquiryDialog = ({ open, onClose, title = 'Enquire Now' }) => {
    const theme = useTheme();
    const fullScreen = useMediaQuery(theme.breakpoints.down('sm'));
    const [loading, setLoading] = useState(false);
    const [snack, setSnack] = useState({ open: false, msg: '', severity: 'success' });

    const { control, handleSubmit, reset, formState: { errors } } = useForm({
        resolver: yupResolver(schema),
        defaultValues: { name: '', email: '', phone: '', course: '', message: '' },
    });

    const onSubmit = async (data) => {
        setLoading(true);
        try {
            await sendEnquiryEmail(data);
            // Save submission state to localStorage so popup NEVER shows again after filling
            localStorage.setItem('genzen_enquiry_submitted', 'true');
            setSnack({ open: true, msg: "Thanks! We've received your enquiry. Our team will call you shortly.", severity: 'success' });
            reset();
            setTimeout(onClose, 1500);
        } catch {
            setSnack({ open: true, msg: 'Something went wrong. Please try again or call us directly.', severity: 'error' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <Dialog
                open={open}
                onClose={onClose}
                fullScreen={fullScreen}
                maxWidth="sm"
                fullWidth
                PaperProps={{
                    sx: {
                        borderRadius: fullScreen ? 0 : 3,
                        overflow: 'hidden',
                    },
                }}
            >
                {/* Gradient Header */}
                <Box sx={{ background: genzenGradient, px: 3, py: 2.5, position: 'relative' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <SchoolIcon sx={{ color: '#fff', fontSize: 28 }} />
                        <Box>
                            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, lineHeight: 1.2 }}>
                                {title}
                            </Typography>
                            <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.85)' }}>
                                Our senior counsellor will contact you within 24 hours
                            </Typography>
                        </Box>
                    </Box>
                    <IconButton
                        onClick={onClose}
                        sx={{ position: 'absolute', top: 10, right: 10, color: '#fff' }}
                    >
                        <CloseIcon />
                    </IconButton>
                </Box>

                <DialogContent sx={{ pt: 3, pb: 1 }}>
                    <Box component="form" noValidate>
                        <Controller
                            name="name"
                            control={control}
                            render={({ field }) => (
                                <TextField
                                    {...field}
                                    label="Full Name *"
                                    fullWidth
                                    size="small"
                                    error={!!errors.name}
                                    helperText={errors.name?.message}
                                    sx={{ mb: 2 }}
                                />
                            )}
                        />
                        <Controller
                            name="phone"
                            control={control}
                            render={({ field }) => (
                                <TextField
                                    {...field}
                                    label="Phone Number *"
                                    fullWidth
                                    size="small"
                                    error={!!errors.phone}
                                    helperText={errors.phone?.message}
                                    sx={{ mb: 2 }}
                                />
                            )}
                        />
                        <Controller
                            name="email"
                            control={control}
                            render={({ field }) => (
                                <TextField
                                    {...field}
                                    label="Email Address *"
                                    fullWidth
                                    size="small"
                                    error={!!errors.email}
                                    helperText={errors.email?.message}
                                    sx={{ mb: 2 }}
                                />
                            )}
                        />
                        <Controller
                            name="course"
                            control={control}
                            render={({ field }) => (
                                <TextField
                                    {...field}
                                    label="Course Interested *"
                                    select
                                    fullWidth
                                    size="small"
                                    error={!!errors.course}
                                    helperText={errors.course?.message}
                                    sx={{ mb: 2 }}
                                >
                                    {courses.map((c) => (
                                        <MenuItem key={c} value={c}>{c}</MenuItem>
                                    ))}
                                </TextField>
                            )}
                        />
                        <Controller
                            name="message"
                            control={control}
                            render={({ field }) => (
                                <TextField
                                    {...field}
                                    label="Message (optional)"
                                    fullWidth
                                    size="small"
                                    multiline
                                    rows={2}
                                    sx={{ mb: 1 }}
                                />
                            )}
                        />
                    </Box>
                </DialogContent>

                <DialogActions sx={{ px: 3, pb: 3, flexDirection: 'column', gap: 1 }}>
                    <Button
                        fullWidth
                        onClick={handleSubmit(onSubmit)}
                        disabled={loading}
                        sx={{
                            background: genzenGradient,
                            color: '#fff',
                            fontWeight: 700,
                            py: 1.3,
                            borderRadius: '50px',
                            fontSize: '1rem',
                            '&:hover': { opacity: 0.9 },
                            '&:disabled': { opacity: 0.6 },
                        }}
                    >
                        {loading ? <CircularProgress size={22} color="inherit" /> : 'Submit Enquiry'}
                    </Button>
                    <Link
                        component="button"
                        onClick={onClose}
                        underline="hover"
                        sx={{ color: 'text.secondary', fontSize: '0.85rem', cursor: 'pointer' }}
                    >
                        No thanks, I'll explore on my own
                    </Link>
                </DialogActions>
            </Dialog>

            <Snackbar
                open={snack.open}
                autoHideDuration={10000}
                onClose={() => setSnack((s) => ({ ...s, open: false }))}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
            >
                <Alert severity={snack.severity} variant="filled" onClose={() => setSnack((s) => ({ ...s, open: false }))}>
                    {snack.msg}
                </Alert>
            </Snackbar>
        </>
    );
};

export default EnquiryDialog;
