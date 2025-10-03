import {apiInstance} from "./apiInstance.ts";

export const getRandomFact = async () => (await apiInstance.get<{
  id: string;
  language: string;
  permalink: string;
  source: string
  source_url: string
  text: string}>
('/api/v2/facts/random')).data