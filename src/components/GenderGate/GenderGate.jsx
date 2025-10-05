import { useEffect, useMemo, useState } from "react";
import { useUser } from "@clerk/clerk-react";
import { useDispatch } from "react-redux";
import { updateGender } from "../../features/weather/weatherContextSlice";
import GenderSelectModal from "../GenderSelectModal/GenderSelectModal";

export default function GenderGate() {
  const dispatch = useDispatch();
  const { isLoaded, isSignedIn, user } = useUser();
  const existingGender = user?.unsafeMetadata?.gender ?? "";

  const mustPrompt = useMemo(
    () => isLoaded && isSignedIn && !existingGender,
    [isLoaded, isSignedIn, existingGender]
  );

  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setOpen(mustPrompt);
  }, [mustPrompt]);

  if (!isLoaded) return null;

  async function handleSelect(genderValue) {
    if (!user || saving) return;
    setSaving(true);
    setError("");

    try {
      const prev = user.unsafeMetadata || {};
      const next = { ...prev, gender: genderValue };
      const size = new Blob([JSON.stringify(next)]).size;
      if (size > 8 * 1024) throw new Error("Metadata too large");

      await user.update({ unsafeMetadata: next });
      dispatch(updateGender(genderValue));
      setOpen(false);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to save gender");
    } finally {
      setSaving(false);
    }
  }

  if (!open) return null;

  return (
    <GenderSelectModal
      isOpen={open}
      onClose={() => setOpen(false)}
      onSelect={handleSelect}
      saving={saving}
      error={error}
    />
  );
}
