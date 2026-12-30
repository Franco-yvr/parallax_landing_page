import * as React from 'react';
import { makeStyles } from '@material-ui/core/styles';
import Accordion from '@material-ui/core/Accordion';
import AccordionDetails from '@material-ui/core/AccordionDetails';
import AccordionSummary from '@material-ui/core/AccordionSummary';
import Box from '@material-ui/core/Box';
import Container from '@material-ui/core/Container';
import Link from '@material-ui/core/Link';
import Typography from '@material-ui/core/Typography';
import ExpandMoreIcon from '@material-ui/icons/ExpandMore';

const useStyles = makeStyles((theme) => ({
    container: {
        paddingTop: theme.spacing(12),
        paddingBottom: theme.spacing(16),
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: theme.spacing(6),
        [theme.breakpoints.down('sm')]: {
            paddingTop: theme.spacing(4),
            paddingBottom: theme.spacing(8),
            gap: theme.spacing(3),
        },
    },
    title: {
        color: theme.palette.text.primary,
        width: '60%',
        textAlign: 'center',
        [theme.breakpoints.down('md')]: {
            width: '100%',
            textAlign: 'center'
        },
    },
    accordionContent: {
        maxWidth: '70%',
        [theme.breakpoints.down('md')]: {
            maxWidth: '100%',
        },
    },
    datasetList: {
        marginLeft: theme.spacing(2),
    },
    datasetItem: {
        paddingTop: theme.spacing(0.5),
        paddingBottom: theme.spacing(0.5),
    },
}));

export default function FAQ() {
    const classes = useStyles();
    const [expanded, setExpanded] = React.useState(false);

    const handleChange = (panel) => (event, isExpanded) => {
        setExpanded(isExpanded ? panel : false);
    };

    return (
        <Container id="faq" className={classes.container}>
            <Typography variant="h3" style={{
                fontWeight: 700,
                paddingBottom: '0px',
                color: '#000000',
                textAlign: 'center'
            }}>
                FAQ
            </Typography>
            <Box width="100%">
                <Accordion expanded={expanded === 'panel1'} onChange={handleChange('panel1')}>
                    <AccordionSummary
                        expandIcon={<ExpandMoreIcon />}
                        aria-controls="panel1d-content"
                        id="panel1d-header"
                    >
                        <Typography variant="h6" style={{
                            fontWeight: 'medium',
                            color: '#000000'
                        }}>
                            Which technologies do you support?
                        </Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                        <Typography variant="body1" style={{
                            opacity: 0.7,
                            color: '#000000'
                        }} gutterBottom className={classes.accordionContent}>
                            We use Google Cloud, Terraform and Kubernetes to define imaging data and compute platforms as code, and build ML training and labelling pipelines on top of them. We also migrate imaging data between compute providers and develop imaging classifiers with transfer learning. Use the onboarding call to tell us about your stack and which imaging workflows you want to support.
                        </Typography>
                    </AccordionDetails>
                </Accordion>
                <Accordion expanded={expanded === 'panel2'} onChange={handleChange('panel2')}>
                    <AccordionSummary
                        expandIcon={<ExpandMoreIcon />}
                        aria-controls="panel2d-content"
                        id="panel2d-header"
                    >
                        <Typography variant="h6" style={{
                            fontWeight: 'medium',
                            color: '#000000'
                        }}>
                            What are the payment terms?
                        </Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                        <Typography variant="body1" style={{
                            opacity: 0.7,
                            color: '#000000'
                        }} gutterBottom className={classes.accordionContent}>
                            Every project arrangement differs based on the customer situation. Typically payments are made on a milestone basis. We collect 25% upfront, then 25% upon completion of each 3 milestones. Payments can be made by credit card, e-transfer, or wire transfer. We meet with you at every step to ensure alignment from start to finish.
                        </Typography>
                    </AccordionDetails>
                </Accordion>
                <Accordion expanded={expanded === 'panel3'} onChange={handleChange('panel3')}>
                    <AccordionSummary
                        expandIcon={<ExpandMoreIcon />}
                        aria-controls="panel3d-content"
                        id="panel3d-header"
                    >
                        <Typography variant="h6" style={{
                            fontWeight: 'medium',
                            color: '#000000'
                        }}>
                            What makes TensorGeeks stand out from others in the market?
                        </Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                        <Typography variant="body1" style={{
                            opacity: 0.7,
                            color: '#000000'
                        }} gutterBottom className={classes.accordionContent}>
                            TensorGeeks connects data management, compute and model development for imaging. Our work includes Terraform-defined Google Cloud infrastructure supporting FDA-track evidence datasets, as well as open-source Kaggle notebooks such as DermAssist. We share what we learn with ML engineers, clinicians and data teams, and have placed 3rd at the Rogers 5G Edge Codeathon and 2nd at the Blockchain@UBC blockathon.
                        </Typography>
                    </AccordionDetails>
                </Accordion>
                <Accordion expanded={expanded === 'panel4'} onChange={handleChange('panel4')}>
                    <AccordionSummary
                        expandIcon={<ExpandMoreIcon />}
                        aria-controls="panel4d-content"
                        id="panel4d-header"
                    >
                        <Typography variant="h6" style={{
                            fontWeight: 'medium',
                            color: '#000000'
                        }}>
                            How can TensorGeeks help your imaging model development team?
                        </Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                        <Typography variant="body1" style={{
                            opacity: 0.7,
                            color: '#000000'
                        }} gutterBottom className={classes.accordionContent}>
                            Whether you are moving your first imaging dataset onto scalable compute or preparing evidence for a regulatory submission, we can take on a focused engagement or support your team over time. We offer architecture reviews, Terraform builds, imaging data migrations, ML training and labelling pipelines, and hands-on model development, scoped to where your project is now.
                        </Typography>
                    </AccordionDetails>
                </Accordion>
                <Accordion expanded={expanded === 'panel1'} onChange={handleChange('panel1')}>
                    <AccordionSummary
                        expandIcon={<ExpandMoreIcon />}
                        aria-controls="panel1d-content"
                        id="panel1d-header"
                    >
                        <Typography variant="h6" style={{
                            fontWeight: 'medium',
                            color: '#000000'
                        }}>
                            What is a free consultation?
                        </Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                        <Typography variant="body1" style={{
                            opacity: 0.7,
                            color: '#000000'
                        }} gutterBottom className={classes.accordionContent}>
                            You can reach us at <Link> Franco@TensorGeeks.com </Link> or by filling out the Contact Us form above.
                            We respond within the next business day. A free consultation is an opportunity to learn more about your imaging data, compute and model development needs over a 15 minute virtual or phone call. You can also visit our office in Kitsilano, Vancouver on appointment and we can visit your operations if required.
                        </Typography>
                    </AccordionDetails>
                </Accordion>
            </Box>
        </Container>
    );
}