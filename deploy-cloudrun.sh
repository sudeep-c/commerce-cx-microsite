#!/usr/bin/env bash
set -euo pipefail

PROJECT_ID="${1:-}"
REGION="${2:-asia-south1}"
SERVICE_NAME="${3:-commerce-cx-3-microsite}"

if [[ -z "$PROJECT_ID" ]]; then
  echo "Usage: ./deploy-cloudrun.sh <GCP_PROJECT_ID> [REGION=asia-south1] [SERVICE_NAME=commerce-cx-3-microsite]"
  exit 1
fi

echo "Deploying ${SERVICE_NAME} to Cloud Run in project ${PROJECT_ID} (${REGION})..."
gcloud run deploy "${SERVICE_NAME}" \
  --project="${PROJECT_ID}" \
  --region="${REGION}" \
  --source=. \
  --allow-unauthenticated \
  --port=8080 \
  --memory=256Mi \
  --cpu=1 \
  --max-instances=5
