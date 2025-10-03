import { FactCard } from "./features/FactCard/FactCard.tsx";
import {useLayoutEffect, useState} from "react";
import {getRandomFact} from "./shared/api/requests.ts";

function App() {
  const [fact, setFact] = useState<string>('');

  const loadFact = async () => {
    const loadedFact = await getRandomFact();
    setFact(loadedFact.text)
  }

  useLayoutEffect(() => {
    loadFact()
  }, []);

  return (
    <FactCard fact={fact} onClick={loadFact} />
  )
}

export default App
