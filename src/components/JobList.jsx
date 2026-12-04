import React from "react";
import PropTypes from "prop-types";
import { Tabs, Tab, Typography, Box, useTheme, useMediaQuery } from "@mui/material";
import FadeInSection from "./FadeInSection";

function TabPanel(props) {
  const { children, value, index, isMobile, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={isMobile ? `full-width-tabpanel-${index}` : `vertical-tabpanel-${index}`}
      aria-labelledby={isMobile ? `full-width-tab-${index}` : `vertical-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: { xs: 2, sm: 3 } }}>
          <Typography component="div">{children}</Typography>
        </Box>
      )}
    </div>
  );
}

TabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.any.isRequired,
  value: PropTypes.any.isRequired,
  isMobile: PropTypes.bool
};

function a11yProps(index, isMobile) {
  if (isMobile) {
    return {
      id: "full-width-tab-" + index,
      "aria-controls": "full-width-tabpanel-" + index,
    };
  } else {
    return {
      id: "vertical-tab-" + index,
      "aria-controls": "vertical-tabpanel-" + index,
    };
  }
}

const JobList = () => {
  const [value, setValue] = React.useState(0);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const experienceItems = {
    Capgemini: {
      jobTitle: "Software Engineer Intern @",
      duration: "MAR 2026 - AUG 2026 · LILLE, FRANCE",
      desc: [
        "Project Mira: an application with an intelligent assistant for virtual try-on and clothing recommendations.",
        "Designed and shipped a 13-page FastAPI + React.js PWA orchestrating 6 AI models (Whisper, MediaPipe, Llama 3, Gemini Vision, Edge-TTS, fashn-vton).",
        "Full ownership of the technical lifecycle: architecture, development, testing, AI integration and iteration on user feedback.",
        "Cut the assistant's response time from 10s to 3s by streaming audio in segments and switching inference to Groq.",
      ],
    },
    Chronnocorp: {
      jobTitle: "Fullstack Web Developer Intern @",
      duration: "APR 2025 - AUG 2025 · FULL REMOTE",
      desc: [
        "Designed and built an application where former tenants rate and review the housing they lived in, backed by a secure REST API.",
        "Set up secure authentication, role-based access management, unit tests and a CI/CD pipeline, ensuring separated access and reliable business operations.",
      ],
    },
    "TIAD Lab": {
      jobTitle: "Machine Learning Research Intern @",
      duration: "JAN 2024 - JUL 2024 · BENI MELLAL, MOROCCO",
      desc: [
        "Improved a CNN's skin cancer classification performance from 49.8% to 90.1% using a bilevel optimization approach.",
        "Conducted under the supervision of Prof. Mourad Nachaoui.",
      ],
    },
    HiziConnect: {
      jobTitle: "Fullstack Web Developer Intern @",
      duration: "MAY 2023 - SEP 2023 · FULL REMOTE",
      desc: [
        "Developed the admin area of a school management application (Java Spring Boot / Angular).",
        "Built secure REST APIs with role-based access control (Spring Security).",
      ],
    },
  };

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <Box sx={{ 
      flexGrow: 1, 
      bgcolor: "transparent", 
      display: "flex", 
      flexDirection: isMobile ? "column" : "row",
      height: "auto",
      minHeight: 300
    }}>
      <Tabs
        orientation={!isMobile ? "vertical" : "horizontal"}
        variant="scrollable"
        scrollButtons="auto"
        value={value}
        onChange={handleChange}
        sx={{ 
          borderRight: isMobile ? 0 : 1, 
          borderBottom: isMobile ? 1 : 0,
          borderColor: "var(--lightest-navy)",
          "& .MuiTabs-indicator": {
            backgroundColor: "var(--blue)"
          },
          "& .MuiTabs-flexContainer": {
            borderBottom: isMobile ? "1px solid var(--lightest-navy)" : "none"
          }
        }}
      >
        {Object.keys(experienceItems).map((key, i) => (
          <Tab 
            key={i} 
            label={key} 
            {...a11yProps(i, isMobile)} 
            sx={{
              color: "var(--slate)",
              fontFamily: "NTR",
              fontSize: "14px",
              textAlign: isMobile ? "center" : "left",
              alignItems: isMobile ? "center" : "flex-start",
              textTransform: "none",
              padding: "10px 20px",
              minHeight: "48px",
              minWidth: isMobile ? "120px" : "auto",
              "&.Mui-selected": {
                color: "var(--blue)"
              },
              "&:hover": {
                color: "var(--blue)",
                backgroundColor: "var(--blue-tint)"
              }
            }}
          />
        ))}
      </Tabs>
      <Box sx={{ flexGrow: 1 }}>
        {Object.keys(experienceItems).map((key, i) => (
          <TabPanel key={i} value={value} index={i} isMobile={isMobile}>
            <span className="joblist-job-title">
              {experienceItems[key]["jobTitle"] + " "}
            </span>
            <span className="joblist-job-company">{key}</span>
            <div className="joblist-duration">
              {experienceItems[key]["duration"]}
            </div>
            <ul className="job-description">
              {experienceItems[key]["desc"].map(function (descItem, i) {
                return (
                  <FadeInSection key={i} delay={(i + 1) * 100 + "ms"}>
                    <li>{descItem}</li>
                  </FadeInSection>
                );
              })}
            </ul>
          </TabPanel>
        ))}
      </Box>
    </Box>
  );
};

export default JobList;
