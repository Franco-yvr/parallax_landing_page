import { Grid, Typography, Button, Box } from '@material-ui/core';
import React, { useState, useEffect } from 'react';
import { Dialog, DialogTitle, DialogContent, DialogContentText } from '@material-ui/core';
import { InlineWidget } from "react-calendly";
import { CALENDLY_URL } from "../config";

const Consultation = () => {
    const [openCalendly, setOpenCalendly] = useState(false);
    const [preloadCalendly, setPreloadCalendly] = useState(false);

    useEffect(() => {
        let idleId;
        let timeoutId;
        const schedulePreload = () => {
            if (typeof window.requestIdleCallback === 'function') {
                idleId = window.requestIdleCallback(() => setPreloadCalendly(true), { timeout: 2000 });
            } else {
                timeoutId = window.setTimeout(() => setPreloadCalendly(true), 2000);
            }
        };
        if (document.readyState === 'complete') {
            schedulePreload();
        } else {
            window.addEventListener('load', schedulePreload, { once: true });
        }
        return () => {
            window.removeEventListener('load', schedulePreload);
            if (idleId !== undefined) window.cancelIdleCallback(idleId);
            if (timeoutId !== undefined) window.clearTimeout(timeoutId);
        };
    }, []);

    const preloadCalendlyNow = () => setPreloadCalendly(true);
    const calendlyLink = CALENDLY_URL
    const [scroll, setScroll] = useState('paper');
    const descriptionElementRef = React.useRef(null);
    const handleClose = () => {
        setOpenCalendly(false);
    };




    return (
        <Box style={{
            width: '100%',
            display: 'flex',
            minHeight: '300px',
            alignItems: 'center',
            justifyContent: 'center',
            marginTop: '0',
            paddingTop: '0'
        }}>
            <Grid container spacing={6} style={{
                display: 'flex',
                alignItems: 'center',
                maxWidth: '1300px',
                paddingTop: '0px',
                paddingBottom: '0px'
            }}>
                <Grid item xs={12} md={12} style={{
                    textAlign: 'center' // Centers the text horizontally in the grid item
                }}>
                    <Typography variant="h3" style={{
                        fontWeight: 700,
                        paddingBottom: '15px',
                        color: '#000000',
                        textAlign: 'center'
                    }}>
                        Data + Compute Infrastructure
                    </Typography>
                    <Typography variant="body1" style={{
                        opacity: 0.7,
                        paddingBottom: '20px',
                        color: '#000000',
                        textAlign: 'center'
                    }}>
                        Tell us about your imaging data, Kubernetes and compute needs, and the models you're developing, in a free consultation
                    </Typography>
                    <Button
                        variant="contained"
                        style={{
                            width: '225px',
                            fontSize: '16px',
                            backgroundColor: '#0A4A65', // Set custom color here
                            color: 'white', // Optional: Set text color if needed
                        }}
                        // component={Link} to="#Pricing"
                        // href={"/#Pricing"}
                        onClick={() => {
                            setPreloadCalendly(true);
                            setOpenCalendly(true);
                        }}
                        onMouseEnter={preloadCalendlyNow}
                        onFocus={preloadCalendlyNow}
                        onTouchStart={preloadCalendlyNow}
                    >
                        Free Consultation
                    </Button>


                    {/* <Typography variant="h3" fontWeight={700} style={{
                        fontSize: '24px', // Set a large font size for "OR"
                        color: 'grey', // Optional: Different color to make it stand out
                        // marginLeft: '10px', // Adds spacing before "OR"
                        paddingTop: '110px', // Adds spacing after "OR"
                        paddingBottom: '0px' // Adds spacing after "OR"
                    }}>
                        OR
                    </Typography> */}
                </Grid>
                <Dialog
                    open={openCalendly}
                    keepMounted
                    onClose={handleClose}
                    scroll={scroll}
                    aria-labelledby="consultation-dialog-title"
                    aria-describedby="consultation-dialog-description"
                    maxWidth="sm" // Set to 'lg', 'md', or 'sm' for predefined sizes
                    fullWidth
                    sx={{
                        '& .MuiDialog-paper': {
                            height: '1000px', // Match widget height
                            width: '80%', // Optional: control width
                        },
                    }}
                >
                    <DialogTitle id="consultation-dialog-title">Speak directly with a data engineer</DialogTitle>
                    <DialogContent dividers={scroll === 'paper'}>
                        <DialogContentText
                            id="consultation-dialog-description"
                            ref={descriptionElementRef}
                            tabIndex={-1}
                        >
                            { (preloadCalendly || openCalendly) && (
                                <InlineWidget
                                    url={calendlyLink}
                                    styles={{ width: '100%', height: '1000px', border: 'none', paddingTop: 50, margin: 0 }}
                                />
                            )}
                        </DialogContentText>
                    </DialogContent>
                </Dialog>
                {/* <Grid item xs={12} md={5}>
          <img src={'url("/images/OperationAuditHero.png")'} alt="My Team" style={{
            width: '100%'
          }} />
        </Grid> */}
            </Grid>
        </Box >
    );
};

export default Consultation;