import type { FC } from "react";
import {Box} from "@mui/material";

export const FactCard: FC = () => {
  return <Box sx={{
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    border: '1px solid black',
    borderRadius: '12px',
    width: '570px',
    height: '70%',
    padding: '24px'
  }}>
    <p style={{ margin: 'auto', width: 'fit-content' }}>Карточка с новыми фактами</p>
  </Box>
}