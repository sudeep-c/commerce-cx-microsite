import { QCOM_JOURNEYS } from './journeys/qcomJourneys.js';
import { MARKETPLACE_JOURNEYS } from './journeys/marketplaceJourneys.js';
import { FASHION_JOURNEYS } from './journeys/fashionJourneys.js';
import { HIGHVALUE_JOURNEYS } from './journeys/highvalueJourneys.js';
import { AGENTIC_JOURNEYS } from './journeys/agenticJourneys.js';

export const PERSONA_JOURNEYS = {
  ...QCOM_JOURNEYS,
  ...MARKETPLACE_JOURNEYS,
  ...FASHION_JOURNEYS,
  ...HIGHVALUE_JOURNEYS,
  ...AGENTIC_JOURNEYS
};
