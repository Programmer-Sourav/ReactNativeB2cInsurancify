import { useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  claimsLoaded,
  incidentDescChanged,
  amountChanged,
  documentAdded,
  submitStarted,
  submitSucceeded,
  submitFailed
} from "@/store/slices/claimsSlice";
import { fetchClaims } from "@/lib/api/reads/claims.reads";
import { submitClaimRequest } from "@/lib/api/writes/claims.writes";
import { presignUpload } from "@/lib/api/writes/policy.writes";

export function useClaims() {
  const dispatch = useDispatch();
  const { list, draftIncidentDesc, draftAmount, draftDocumentKeys, submitStatus } = useSelector(
    (s) => s.claims
  );

  const loadClaims = useCallback(async () => {
    const claims = await fetchClaims();
    dispatch(claimsLoaded(claims));
  }, [dispatch]);

  const setIncidentDesc = useCallback((v) => dispatch(incidentDescChanged(v)), [dispatch]);
  const setAmount = useCallback((v) => dispatch(amountChanged(v)), [dispatch]);

  const uploadClaimDocument = useCallback(
    async (file) => {
      const { uploadUrl, key } = await presignUpload({ fileName: file.name, contentType: file.mimeType });
      const fileBlob = await (await fetch(file.uri)).blob();
      await fetch(uploadUrl, { method: "PUT", body: fileBlob });
      dispatch(documentAdded(key));
    },
    [dispatch]
  );

  const submitClaim = useCallback(
    async (policyId) => {
      dispatch(submitStarted());
      try {
        const claim = await submitClaimRequest({
          policyId,
          incidentDesc: draftIncidentDesc,
          amountClaimed: draftAmount,
          documentS3Keys: draftDocumentKeys
        });
        dispatch(submitSucceeded());
        return claim;
      } catch {
        dispatch(submitFailed());
        return null;
      }
    },
    [draftIncidentDesc, draftAmount, draftDocumentKeys, dispatch]
  );

  return {
    claims: list,
    draftIncidentDesc,
    draftAmount,
    submitStatus,
    loadClaims,
    setIncidentDesc,
    setAmount,
    uploadClaimDocument,
    submitClaim
  };
}
