import { Box, useTheme } from "@mui/material";
import { tokens } from "../theme";

const ProgressCircle = ({ progress = 0.75, size = 40, thickness = 6}) => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

  const safe = Math.min(1, Math.max(0, Number(progress)));
  const angle = safe * 360;

  return (
    <Box
      sx={{
        width: size,
        height: size,
        borderRadius: "50%",
        transform: "rotate(-90deg)",

        // 先画“底圈 + 进度弧”
        background: `
          conic-gradient(
            ${colors.greenAccent[500]} 0deg ${angle}deg,
            transparent ${angle}deg 360deg
          ),
          conic-gradient(${colors.blueAccent[500]} 0deg 360deg)
        `,

        // 再用 mask 挖空：外圆为1，内圆为0 → 形成圆环
        WebkitMask: `radial-gradient(
          farthest-side,
          transparent calc(100% - ${thickness}px),
          #000 calc(100% - ${thickness}px)
        )`,
        mask: `radial-gradient(
          farthest-side,
          transparent calc(100% - ${thickness}px),
          #000 calc(100% - ${thickness}px)
        )`,
      }}
    />
  );
};

export default ProgressCircle;