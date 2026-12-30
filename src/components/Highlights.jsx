import * as React from 'react';
import classNames from 'classnames';
import { makeStyles } from '@material-ui/core/styles';
import Box from '@material-ui/core/Box';
import Button from '@material-ui/core/Button';
import Card from '@material-ui/core/Card';
import Chip from '@material-ui/core/Chip';
import Collapse from '@material-ui/core/Collapse';
import Container from '@material-ui/core/Container';
import Grid from '@material-ui/core/Grid';
import Typography from '@material-ui/core/Typography';
import BuildRoundedIcon from '@material-ui/icons/BuildRounded';
import SettingsSuggestIcon from '@material-ui/icons/SettingsRounded';
import ThumbUpAltRoundedIcon from '@material-ui/icons/ThumbUpAltRounded';
import ExpandMoreIcon from '@material-ui/icons/ExpandMore';

const items = [
    {
        icon: <SettingsSuggestIcon />,
        title: 'Ultrasound Model Inference',
        description:
            'Ultrasound model inference compute and data platform for an imaging company on an FDA track, built on GCP with Terraform and ML training and labelling pipelines',
        href: 'https://deepbreathe.ai',
        challenge:
            'An imaging company on an FDA track needed traceable, reproducible data and ML infrastructure for ultrasound model development, with its imaging data spread across compute providers.',
        built: [
            'Production Google Cloud data infrastructure defined in Terraform.',
            'ML training and labelling pipelines running on that infrastructure.',
            'Evidence datasets for regulatory submission.',
            'Migration of M-mode ultrasound imaging files from Azure to GCP.',
        ],
        stack: ['Google Cloud', 'Terraform', 'ML pipelines', 'Azure-to-GCP migration'],
    },
    {
        icon: <BuildRoundedIcon />,
        title: 'Matt3r Technologies',
        description:
            'Data engineering (January to September 2023) at Matt3r, which uses AI to turn vehicle driving data into structured data for safer automated driving',
        href: 'https://matt3r.ai',
        challenge:
            'Matt3r builds AI on vehicle driving data and needed data engineering for its vehicle driving data platform.',
        built: [
            'As a Data Engineer at Matt3r Technologies from January to September 2023, Franco did data engineering work for the company\'s vehicle driving data platform.',
        ],
        stack: ['Data engineering', 'Vehicle data', 'Python'],
    },
    {
        icon: <ThumbUpAltRoundedIcon />,
        title: 'DermAssist',
        description:
            'Open-source Kaggle notebook that classifies photos into 23 skin disease categories from the DermNet dataset using transfer learning',
        href: 'https://www.kaggle.com/code/frankensteinyvr/dermassist',
        challenge:
            'Classify photos from the DermNet dataset into 23 skin disease categories and publish the work as an open-source notebook.',
        built: [
            'An open-source Kaggle notebook that uses transfer learning to classify photos into 23 skin disease categories from the DermNet dataset.',
        ],
        stack: ['Python', 'Transfer learning', 'Computer vision', 'Kaggle'],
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
  cards: {
    width: '100%',
  },
  card: {
    padding: theme.spacing(3),
    height: '100%',
    border: '1px solid white',
    background: 'transparent',
    backgroundColor: 'white',
    textAlign: 'center',
    cursor: 'pointer',
    transition: 'border-color 200ms ease, box-shadow 200ms ease, background-color 200ms ease',
    '&:hover': {
      borderColor: 'rgba(10, 74, 101, 0.4)',
    },
    '&:focus-visible': {
      outline: '3px solid rgba(10, 74, 101, 0.35)',
      outlineOffset: 2,
    },
  },
  cardSelected: {
    '&$cardSelected': {
      borderColor: '#0A4A65',
      backgroundColor: '#f4f9fb',
      boxShadow: '0 0 0 1px #0A4A65, 0 4px 12px rgba(10, 74, 101, 0.15)',
    },
  },
  icon: {
    opacity: '50%',
  },
  affordance: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing(0.5),
    marginTop: theme.spacing(2),
    color: '#0A4A65',
    fontWeight: 500,
  },
  expandIcon: {
    fontSize: 20,
    transition: 'transform 250ms ease',
  },
  expandIconOpen: {
    transform: 'rotate(180deg)',
  },
  panelWrapper: {
    width: '100%',
    scrollMarginTop: 88,
  },
  panel: {
    marginTop: theme.spacing(3),
    padding: theme.spacing(3),
    border: '1px solid rgba(10, 74, 101, 0.25)',
    borderTop: '3px solid #0A4A65',
    borderRadius: 4,
    backgroundColor: '#ffffff',
    boxShadow: theme.shadows[1],
    textAlign: 'left',
    color: '#000000',
    [theme.breakpoints.up('sm')]: {
      padding: theme.spacing(4),
    },
  },
  panelTitle: {
    color: '#0A4A65',
    fontWeight: 700,
    marginBottom: theme.spacing(3),
  },
  panelHeading: {
    color: '#0A4A65',
    fontWeight: 700,
    marginBottom: theme.spacing(1),
  },
  panelText: {
    color: '#000000',
    opacity: 0.8,
  },
  list: {
    margin: 0,
    paddingLeft: theme.spacing(2.5),
    color: '#000000',
    '& li': {
      margin: 0,
      padding: 0,
      marginBottom: theme.spacing(0.5),
    },
  },
  stack: {
    marginTop: theme.spacing(3),
  },
  chips: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: theme.spacing(1),
  },
  chip: {
    color: '#0A4A65',
    backgroundColor: 'rgba(10, 74, 101, 0.08)',
    border: '1px solid rgba(10, 74, 101, 0.2)',
  },
  learnMore: {
    marginTop: theme.spacing(3),
    backgroundColor: '#0A4A65',
    color: '#ffffff',
    '&:hover': {
      backgroundColor: '#083c52',
    },
  },
}));

function isReducedMotion() {
  return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function Highlights() {
  const classes = useStyles();
  const [selected, setSelected] = React.useState(null);
  const [displayed, setDisplayed] = React.useState(0);
  const panelRef = React.useRef(null);
  const selectedRef = React.useRef(null);
  const open = selected !== null;
  const active = items[displayed];

  const toggle = (index) => {
    const next = selectedRef.current === index ? null : index;
    selectedRef.current = next;
    setSelected(next);
    if (next !== null) setDisplayed(next);
  };

  const handleKeyDown = (event, index) => {
    if (event.target !== event.currentTarget) return;
    if (event.key === 'Enter' || event.key === ' ' || event.key === 'Spacebar') {
      event.preventDefault();
      if (!event.repeat) toggle(index);
    }
  };

  React.useEffect(() => {
    if (selected === null) return undefined;
    const timer = window.setTimeout(() => {
      const panel = panelRef.current;
      if (!panel) return;
      const rect = panel.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const topOffset = 80;
      const requiredVisible = Math.min(rect.height, viewportHeight - topOffset - 16);
      const visibleTop = Math.max(rect.top, topOffset);
      const visibleBottom = Math.min(rect.bottom, viewportHeight);
      const visible = visibleBottom - visibleTop;
      if (rect.top < topOffset || rect.top >= viewportHeight || visible < requiredVisible * 0.6) {
        window.scrollTo({
          top: window.pageYOffset + rect.top - topOffset + 8,
          behavior: isReducedMotion() ? 'auto' : 'smooth',
        });
      }
    }, 360);
    return () => window.clearTimeout(timer);
  }, [selected]);

  return (
    <Box id="highlights" className={classes.root}>
      <Container className={classes.container}>
        <Box className={classes.headerBox}>
          <Typography variant="h3" style={{
              fontWeight: 700,
              paddingBottom: '15px',
              color: '#000000'
          }}>
              Case Studies
          </Typography>
          <Typography variant="body1" style={{
              opacity: 0.7,
              paddingBottom: '20px',
              color: '#000000'
          }}>
              A closer look at our work in imaging model development, data engineering and open-source machine learning
          </Typography>
        </Box>

        <Box className={classes.cards}>
          <Grid container spacing={3}>
            {items.map((item, index) => {
              const isSelected = selected === index;
              return (
                <Grid item xs={12} sm={6} md={4} key={item.title}>
                  <Card
                    id={'case-study-card-' + index}
                    className={classNames(classes.card, { [classes.cardSelected]: isSelected })}
                    role="button"
                    tabIndex={0}
                    aria-expanded={isSelected}
                    aria-controls="case-study-panel"
                    onClick={() => toggle(index)}
                    onKeyDown={(event) => handleKeyDown(event, index)}
                    style={{ display: 'block', color: 'inherit', textDecoration: 'none' }}
                  >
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
                    <Typography variant="body2" className={classes.affordance}>
                      {isSelected ? 'Close case study' : 'Read case study'}
                      <ExpandMoreIcon
                        aria-hidden="true"
                        className={classNames(classes.expandIcon, { [classes.expandIconOpen]: isSelected })}
                      />
                    </Typography>
                  </Card>
                </Grid>
              );
            })}
          </Grid>

          <Box id="case-study-panel" ref={panelRef} className={classes.panelWrapper}>
            <Collapse in={open} timeout={350} unmountOnExit>
              <Box className={classes.panel} role="region" aria-labelledby="case-study-title" aria-live="polite">
                <Typography id="case-study-title" variant="h4" component="h4" className={classes.panelTitle}>
                  {active.title}
                </Typography>
                <Grid container spacing={3}>
                  <Grid item xs={12} md={6}>
                    <Typography variant="h6" component="h5" className={classes.panelHeading}>The challenge</Typography>
                    <Typography variant="body1" className={classes.panelText}>{active.challenge}</Typography>
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <Typography variant="h6" component="h5" className={classes.panelHeading}>What we built</Typography>
                    {active.built.length > 1 ? (
                      <ul className={classes.list}>
                        {active.built.map((line) => (
                          <li key={line}>
                            <Typography variant="body1" className={classes.panelText}>{line}</Typography>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <Typography variant="body1" className={classes.panelText}>{active.built[0]}</Typography>
                    )}
                  </Grid>
                </Grid>
                <Box className={classes.stack}>
                  <Typography variant="h6" component="h5" className={classes.panelHeading}>Stack</Typography>
                  <Box className={classes.chips}>
                    {active.stack.map((tech) => (
                      <Chip key={tech} label={tech} className={classes.chip} />
                    ))}
                  </Box>
                </Box>
                <Button
                  variant="contained"
                  component="a"
                  href={active.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={classes.learnMore}
                >
                  Learn more
                </Button>
              </Box>
            </Collapse>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

export default Highlights;
