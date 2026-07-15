import { useCallback, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { planSelected, proposerDetailsSaved, documentUploaded, draftCleared } from "@/store/slices/cartSlice";
import { purchasePolicy, presignUpload } from "@/lib/api/writes/policy.writes";

export function usePolicyPurchase() {
  const dispatch = useDispatch();
  const draft = useSelector((s) => s.cart);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const selectPlan = useCallback(
    (planId, premium) => dispatch(planSelected({ planId, premium })),
    [dispatch]
  );

  const saveProposer = useCallback((proposer) => dispatch(proposerDetailsSaved(proposer)), [dispatch]);

  /**
   * `file` here is the result of expo-document-picker: { uri, name, mimeType }.
   * We fetch the local file as a blob before PUTting it to the pre-signed
   * S3 URL, since RN's fetch can send a Blob body just like a browser can.
   */
  const uploadDocument = useCallback(
    async (file) => {
      const { uploadUrl, key } = await presignUpload({ fileName: file.name, contentType: file.mimeType });
      const fileBlob = await (await fetch(file.uri)).blob();
      await fetch(uploadUrl, { method: "PUT", body: fileBlob, headers: { "Content-Type": file.mimeType } });
      dispatch(documentUploaded({ key }));
      return key;
    },
    [dispatch]
  );

  const submitPurchase = useCallback(async () => {
    setIsSubmitting(true);
    setError(null);
    try {
      const policy = await purchasePolicy(draft);
      dispatch(draftCleared());
      return policy;
    } catch (err) {
      setError(err.message);
      return null;
    } finally {
      setIsSubmitting(false);
    }
  }, [draft, dispatch]);

  return { draft, selectPlan, saveProposer, uploadDocument, submitPurchase, isSubmitting, error };
}
