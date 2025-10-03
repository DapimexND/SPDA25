import {type FC, useLayoutEffect, useState} from "react";
import {Box} from "@mui/material";
import {getRandomFact} from "../../shared/api/requests.ts";

export const FactCard: FC = () => {
  const [fact, setFact] = useState<string>();

  useLayoutEffect(() => {
    const loadFact = async () => {
      const loadedFact = await getRandomFact();
      setFact(loadedFact.text)
    }
    loadFact()
  }, []);

  return <Box sx={{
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
  }}>
    <p style={{ margin: 'auto', width: 'fit-content' }}>{fact}</p>
  </Box>
}