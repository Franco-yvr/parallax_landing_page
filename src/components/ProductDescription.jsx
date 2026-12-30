/* eslint no-use-before-define: 0 */
import React from "react";
import { makeStyles } from "@material-ui/core/styles";
// import { withStyles } from '@mui/material/styles';
// import { makeStyles } from '@mui/styles';
// import Chat from "@mui/icons-material/Chat";
// import VerifiedUser from "@mui/icons-material/VerifiedUser";
// import Fingerprint from "@mui/icons-material/Fingerprint";
import Chat from "@material-ui/icons/Chat";
import VerifiedUser from "@material-ui/icons/VerifiedUser";
import Fingerprint from "@material-ui/icons/Fingerprint";
import CloudUploadIcon from '@material-ui/icons/CloudUpload';
import PersonAddIcon from '@material-ui/icons/PersonAdd';
import VideocamIcon from '@material-ui/icons/Videocam';
import ImportantDevicesIcon from '@material-ui/icons/ImportantDevices';
// Third Party components from https://www.creative-tim.com/
import GridItem from "../material-ui-assets/components/Grid/GridItem.js";
import InfoArea from "../material-ui-assets/components/InfoArea/InfoArea.js";
import GridContainer from "../material-ui-assets/components/Grid/GridContainer.js";
// Third party styles from https://www.creative-tim.com/
import styles from "../material-ui-assets/jss/material-kit-react/views/landingPageSections/productStyle.js";
import { Typography } from "@material-ui/core";

const useStyles = makeStyles(styles);

// EFFECTS: Renders a the product description section of the Landing Page component
// CREDIT: Based on a free material-kit-react template from https://www.creative-tim.com/
export default function ProductDescription() {
  const classes = useStyles();
  return (
    <div className={classes.section}>
      <GridContainer justify="center">
        <GridItem xs={12} sm={12} md={8}>
          <Typography variant="h3" style={{ 
            fontWeight: 700,
            paddingBottom: '15px',
            color: '#000000',
            textAlign: 'center'
          }}>
            Data & Compute Infrastructure
          </Typography>
          <Typography variant="body1" style={{
            opacity: 0.7,
            paddingBottom: '20px',
            color: '#000000',
            textAlign: 'center'
          }}>
            Model development is only as good as the data and compute behind it. From scattered scans to reproducible training pipelines on Kubernetes, TensorGeeks builds the foundations your imaging models are developed on.
          </Typography>
        </GridItem>
      </GridContainer>
      <div>
        <GridContainer>
          <GridItem xs={12} sm={12} md={4}>
            <InfoArea
              title="Data Management"
              description="Organize imaging data on Google Cloud with Terraform, migrate it across compute providers, and create one source of truth for training, labelling and FDA-track evidence datasets"
              icon={CloudUploadIcon}
              iconColor="info"
              vertical
            />
          </GridItem>
          <GridItem xs={12} sm={12} md={4}>
            <InfoArea
              title="Compute Management"
              description="Run reproducible ML training and labelling pipelines on Kubernetes and infrastructure as code, with GPU compute that scales and stays cost-aware"
              icon={PersonAddIcon}
              iconColor="warning"
              vertical
            />
          </GridItem>
          <GridItem xs={12} sm={12} md={4}>
            <InfoArea
              title="Model Development"
              description="Put that data and compute to work: build imaging classifiers with transfer learning, run training jobs on Kubernetes, and design evaluations with clinical validation in mind"
              icon={ImportantDevicesIcon}
              iconColor="success"
              vertical
            />
          </GridItem>
        </GridContainer>
      </div>
    </div>
  );
}