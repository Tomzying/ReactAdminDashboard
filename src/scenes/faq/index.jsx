import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import { Box, useTheme, Typography } from '@mui/material';
import Header from '../../components/Header';
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { tokens } from '../../theme';

const FAQ = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

  return (
    <Box m='20px'>
      <Header title='FAQ' subtitle='Frequently Asked Questions Page'/>

      <Box height='40px'/>

      <Accordion defaultExpanded sx={{bgcolor: colors.primary[400]}}>
        <AccordionSummary expandIcon={<ExpandMoreIcon/>}>
          <Typography variant='h5' color={colors.greenAccent[500]}>
            An Important Question
          </Typography>
        </AccordionSummary>
        <AccordionDetails>
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Libero officiis esse, placeat repudiandae sit laudantium voluptatum minima blanditiis? Vero dolor mollitia ducimus similique assumenda molestiae aliquam quae sit tempora! Autem?
        </AccordionDetails>
      </Accordion>

      <Accordion defaultExpanded sx={{bgcolor: colors.primary[400]}}>
        <AccordionSummary expandIcon={<ExpandMoreIcon/>}>
          <Typography variant='h5' color={colors.greenAccent[500]}>
            Anothar Important Question
          </Typography>
        </AccordionSummary>
        <AccordionDetails>
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Libero officiis esse, placeat repudiandae sit laudantium voluptatum minima blanditiis? Vero dolor mollitia ducimus similique assumenda molestiae aliquam quae sit tempora! Autem?
        </AccordionDetails>
      </Accordion>

      <Accordion defaultExpanded sx={{bgcolor: colors.primary[400]}}>
        <AccordionSummary expandIcon={<ExpandMoreIcon/>}>
          <Typography variant='h5' color={colors.greenAccent[500]}>
            Your Favorite Question
          </Typography>
        </AccordionSummary>
        <AccordionDetails>
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Libero officiis esse, placeat repudiandae sit laudantium voluptatum minima blanditiis? Vero dolor mollitia ducimus similique assumenda molestiae aliquam quae sit tempora! Autem?
        </AccordionDetails>
      </Accordion>

      <Accordion defaultExpanded sx={{bgcolor: colors.primary[400]}}>
        <AccordionSummary expandIcon={<ExpandMoreIcon/>}>
          <Typography variant='h5' color={colors.greenAccent[500]}>
            Some Random Question
          </Typography>
        </AccordionSummary>
        <AccordionDetails>
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Libero officiis esse, placeat repudiandae sit laudantium voluptatum minima blanditiis? Vero dolor mollitia ducimus similique assumenda molestiae aliquam quae sit tempora! Autem?
        </AccordionDetails>
      </Accordion>
      
      <Accordion defaultExpanded sx={{bgcolor: colors.primary[400]}}>
        <AccordionSummary expandIcon={<ExpandMoreIcon/>}>
          <Typography variant='h5' color={colors.greenAccent[500]}>
            The Final Question
          </Typography>
        </AccordionSummary>
        <AccordionDetails>
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Libero officiis esse, placeat repudiandae sit laudantium voluptatum minima blanditiis? Vero dolor mollitia ducimus similique assumenda molestiae aliquam quae sit tempora! Autem?
        </AccordionDetails>
      </Accordion>
    </Box>
  )
}

export default FAQ;