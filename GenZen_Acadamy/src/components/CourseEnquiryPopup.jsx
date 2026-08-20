import { useEffect, useState } from 'react';
import EnquiryDialog from './EnquiryDialog';

const CourseEnquiryPopup = () => {
    const [open, setOpen] = useState(false);

    useEffect(() => {
        // If user already submitted the form, NEVER pop up again
        const isSubmitted = localStorage.getItem('genzen_enquiry_submitted');
        if (isSubmitted === 'true') return;

        // Check if it has already been shown in this session
        const hasShown = sessionStorage.getItem('genzen_popup_shown');
        if (hasShown === 'true') return;

        // Auto popup after 5 seconds
        const timer = setTimeout(() => {
            const currentSubmitted = localStorage.getItem('genzen_enquiry_submitted');
            if (currentSubmitted !== 'true') {
                setOpen(true);
                sessionStorage.setItem('genzen_popup_shown', 'true');
            }
        }, 5000);

        return () => clearTimeout(timer);
    }, []);

    const handleClose = () => {
        setOpen(false);
    };

    return (
        <EnquiryDialog
            open={open}
            onClose={handleClose}
            title="Get Free Course Guidance & Counselling"
        />
    );
};

export default CourseEnquiryPopup;
