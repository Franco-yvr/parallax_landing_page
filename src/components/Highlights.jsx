import * as React from 'react';
import { makeStyles } from '@material-ui/core/styles';
import Box from '@material-ui/core/Box';
import Card from '@material-ui/core/Card';
import Container from '@material-ui/core/Container';
import Grid from '@material-ui/core/Grid';
import Typography from '@material-ui/core/Typography';
import BuildRoundedIcon from '@material-ui/icons/BuildRounded';
import AutoFixHighIcon from '@material-ui/icons/AutorenewRounded';
import QueryStatsIcon from '@material-ui/icons/AssessmentRounded';
import SettingsSuggestIcon from '@material-ui/icons/SettingsRounded';
import SupportAgentIcon from '@material-ui/icons/HeadsetMicRounded';
import ThumbUpAltRoundedIcon from '@material-ui/icons/ThumbUpAltRounded';

const items = [
    {
        icon: <SettingsSuggestIcon />,
        title: 'Ultrasound AI Inference',
        description:
            'Cloud ultrasound AI inference and data platform for an imaging company on an FDA track, built on GCP with Terraform and ML training and labelling pipelines',
        href: 'https://deepbreathe.ai',
    },
    {
        icon: <BuildRoundedIcon />,
        title: 'Matt3r Technologies',
        description:
            'Data engineering (January to September 2023) at Matt3r, which uses AI to turn vehicle driving data into structured data for safer automated driving',
        href: 'https://matt3r.ai',
    },
    {
        icon: <ThumbUpAltRoundedIcon />,
        title: 'DermAssist',
        description:
            'Open-source Kaggle notebook that classifies photos into 23 skin disease categories from the DermNet dataset using transfer learning',
        href: 'https://www.kaggle.com/code/frankensteinyvr/dermassist',
    },
];

const useStyles = makeStyles((theme) => ({
  root: {
    paddingTop: theme.spacing(4),
    paddingBottom: theme.spacing(4),
    color: 'black',
    backgroundColor: '#ffffff',
    [theme.breakpoints.up('sm')]: {
      paddingTop: theme.spacing(10),
      paddingBottom: theme.spacing(12),
    },
  },
  container: {
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: theme.spacing(3),
    [theme.breakpoints.up('sm')]: {
      gap: theme.spacing(6),
    },
  },
  headerBox: {
    width: '100%',
    textAlign: 'center',
    [theme.breakpoints.up('md')]: {
      width: '60%',
      textAlign: 'center',
    },
  },
  card: {
    padding: theme.spacing(3),
    height: '100%',
    border: '1px solid white',
    background: 'transparent',
    backgroundColor: 'white',
    textAlign: 'center',
  },
  icon: {
    opacity: '50%',
  },
  description: {
    color: 'grey.800',
  },
}));

function Highlights() {
  const classes = useStyles();

  return (
    <Box id="highlights" className={classes.root}>
      <Container className={classes.container}>
        <Box className={classes.headerBox}>
          <Typography variant="h3" style={{
              fontWeight: 700,
              paddingBottom: '15px',
              color: '#000000'
          }}>
              Featured Projects
          </Typography>
          <Typography variant="body1" style={{
              opacity: 0.7,
              paddingBottom: '20px',
              color: '#000000'
          }}>
              Selected work in imaging AI, data engineering and open-source machine learning
          </Typography>
        </Box>

        <Grid container spacing={3}>
          {items.map((item, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <Card className={classes.card} component="a" href={item.href} target="_blank" rel="noopener noreferrer" style={{ display: 'block', color: 'inherit', textDecoration: 'none' }}>
                <Box className={classes.icon}>{item.icon}</Box>
                <div>
                  <Typography variant="h6" style={{ 
                      fontWeight: 'medium',
                      color: '#000000',
                      marginBottom: '8px'
                  }}>
                      {item.title}
                  </Typography>
                  <Typography variant="body1" style={{
                      opacity: 0.7,
                      color: '#000000'
                  }}>
                      {item.description}
                  </Typography>
                </div>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}

export default Highlights;