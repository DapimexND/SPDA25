import {type FC} from "react";
import {Box} from "@mui/material";

interface FactCardProps {
  fact: string;
  onClick: () => void
}

export const FactCard: FC<FactCardProps> = ({ fact, onClick }) => (
  <Box
    onClick={onClick}
    sx={{
      position: 'absolute',
      top: '50%',
      left: '50%',
      transform: 'translate(-50%, -50%)',
      border: '1px solid black',
      borderRadius: '12px',
      width: '570px',
      height: '70%',
      padding: '24px',
      '@media (max-width: 600px)': {
        width: '80%'
      }
    }}
  >
    <p style={{ margin: 'auto', width: 'fit-content' }}>{fact}</p>
  </Box>
)
