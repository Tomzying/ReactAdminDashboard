import { Box, Typography, useTheme } from "@mui/material";
import { tokens } from "../theme";
import ProgressCircle from "./ProgressCircle";
import EmailIcon from "@mui/icons-material/Email";

const StateBox = ({
  title = "12,361",
  subtitle = "Emails Sent",
  progress = 0.75,
  increase = "+14%",
  icon = <EmailIcon sx={{ color: "#4caf50", fontSize: 26 }} />,
}) => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  return (
    <Box width="100%" m="0 30px">
      <Box display="flex" justifyContent="space-between">
        <Box>
          {icon}
          <Typography
            variant="h4"
            fontWeight="bold"
            sx={{ color: colors.grey[100] }}
            p={'10px 0'}
          >
            {title}
          </Typography>
        </Box>
        <Box>
          <ProgressCircle progress={progress} increase={increase} />
        </Box>
      </Box>
      <Box display="flex" justifyContent="space-between">
        <Typography
          variant="h5"
          fontWeight="bold"
          sx={{ color: colors.greenAccent[500] }}
        >
          {subtitle}
        </Typography>
        <Typography
          variant="h5"
          fontWeight="italic"
          sx={{ color: colors.greenAccent[500] }}
        >
          {increase}
        </Typography>
      </Box>
    </Box>
  );
};

export default StateBox;
