import { useCallback, useEffect, useState } from "react";
import { useAuth, useUser } from "@clerk/clerk-react";
import { useDispatch, useSelector } from "react-redux";
import {
  mergePreferences,
  selectPreferences,
} from "../../features/weather/weatherContextSlice";
import useRequireAuth from "../../hooks/useRequireAuth"
import { BackHome, Loading } from "../../components";

function GenderOption({ name, value, label, checked, onChange }) {
  return (
    <label className="group relative flex items-center justify-center p-4 rounded-lg border-2 border-gray-300 has-[:checked]:border-primary cursor-pointer transition-all dark:border-white/10">
      <input
        className="absolute h-full w-full opacity-0 cursor-pointer"
        name={name}
        type="radio"
        value={value}
        checked={checked}
        onChange={() => onChange(value)}
        aria-label={label}
      />
      <span className="text-sm font-medium text-gray-700 group-has-[:checked]:text-primary dark:text-slate-300">
        {label}
      </span>
    </label>
  );
}

function PreferencesList({ title, initialItems = [], placeholder = "Add item...", onChange }) {
  const [items, setItems] = useState(() => Array.isArray(initialItems) ? initialItems : []);
  const [input, setInput] = useState("");

  useEffect(() => {
    setItems(Array.isArray(initialItems) ? initialItems : []);
  }, [initialItems]);

  const normalize = (s) => s.trim();
  const isDup = (arr, v) => arr.some((it) => it.toLowerCase() === v.toLowerCase());

  const onAdd = useCallback((e) => {
    e.preventDefault();
    const next = normalize(input);
    if (!next) return;
    if (isDup(items, next)) {
      setInput("");
      return;
    }
    if (items.length >= 64) {
      return;
    }
    const updated = [...items, next];
    setItems(updated);
    setInput("");
    onChange?.(updated);
  }, [input, items, onChange]);

  const onRemove = useCallback((idx) => {
    const updated = items.filter((_, i) => i !== idx);
    setItems(updated);
    onChange?.(updated);
  }, [items, onChange]);

  return (
    <section>
      <h3 className="text-lg font-semibold text-gray-900 mb-4 dark:text-white">{title}</h3>
      <div className="bg-gray-100 rounded-lg p-4 space-y-3 dark:bg-slate-900/60">
        <form className="flex items-center gap-3" onSubmit={onAdd}>
          <input
            className="flex-grow bg-white border p-3 border-gray-300 rounded text-sm placeholder-gray-400 focus:ring-primary focus:border-primary dark:bg-slate-900 dark:border-slate-700 dark:text-slate-100 dark:placeholder:text-slate-400"
            placeholder={placeholder}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            aria-label={placeholder}
          />
          <button
            className="flex-shrink-0 bg-primary/20 text-primary p-2 rounded-full hover:bg-primary/30 transition-colors"
            type="submit"
            aria-label="Add item"
          >
            <span className="material-symbols-outlined">add</span>
          </button>
        </form>

        <ul className="divide-y divide-gray-200 dark:divide-white/10">
          {items.map((it, idx) => (
            <li key={`${it}-${idx}`} className="flex items-center justify-between py-3">
              <span className="text-sm text-gray-700 dark:text-slate-300">{it}</span>
              <button
                className="text-gray-400 hover:text-red-500 transition-colors p-1 rounded-full dark:text-slate-400 dark:hover:text-red-400"
                onClick={() => onRemove(idx)}
                aria-label={`Remove ${it}`}
                type="button"
              >
                <span className="material-symbols-outlined text-base">delete</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default function SettingsPage() {
  
  useRequireAuth();
  const dispatch = useDispatch();
  const { isLoaded, isSignedIn } = useAuth();
  const { user } = useUser();

  const pref = useSelector(selectPreferences);

  const [gender, setGender] = useState(pref.gender || "unspecified");
  const [likeClothes, setLikeClothes] = useState(pref.likeClothes || []);
  const [dislikeClothes, setDislikeClothes] = useState(pref.dislikeClothes || []);
  const [likeColors, setLikeColors] = useState(pref.likeColours || []);
  const [dislikeColours, setDislikeColours] = useState(pref.dislikeColours || []);

  const [saving, setSaving] = useState(false);
  const [loadError, setLoadError] = useState("");
  const [saveError, setSaveError] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (!isLoaded || !isSignedIn || !user) return;

    try {
      const um = (user.unsafeMetadata || {});
      const g = typeof um.gender === "string" ? um.gender : (pref.gender || "unspecified");
      const lc = Array.isArray(um.likeClothes) ? um.likeClothes : (pref.likeClothes || []);
      const dc = Array.isArray(um.dislikeClothes) ? um.dislikeClothes : (pref.dislikeClothes || []);
      const lcol = Array.isArray(um.likeColors) ? um.likeColors : (pref.likeColours || []);
      const dcol = Array.isArray(um.dislikeColours) ? um.dislikeColours : (pref.dislikeColours || []);

      setGender(g || "unspecified");
      setLikeClothes(lc);
      setDislikeClothes(dc);
      setLikeColors(lcol);
      setDislikeColours(dcol);

      dispatch(mergePreferences({
        gender: g,
        likeClothes: lc,
        dislikeClothes: dc,
        likeColors: lcol,
        dislikeColours: dcol,
      }));
    } catch (e) {
      setLoadError("Failed to load preferences.");
    }
  }, [isLoaded, isSignedIn, user, dispatch]);

  const normalizeList = useCallback((arr) => {
    const out = [];
    const seen = new Set();
    for (const raw of Array.isArray(arr) ? arr : []) {
      const s = String(raw).trim();
      if (!s) continue;
      const key = s.toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);
      out.push(s);
      if (out.length >= 64) break;
    }
    return out;
  }, []);

  const onSave = useCallback(async () => {
    if (!isLoaded || !isSignedIn || !user) return;
    setSaving(true);
    setSaved(false);
    setSaveError("");

    const payload = {
      gender: gender || "unspecified",
      likeClothes: normalizeList(likeClothes),
      dislikeClothes: normalizeList(dislikeClothes),
      likeColors: normalizeList(likeColors),
      dislikeColours: normalizeList(dislikeColours),
    };

    try {
      await user.update({
        unsafeMetadata: {
          ...user.unsafeMetadata,
          ...payload,
        },
      });

      dispatch(mergePreferences(payload));

      setSaved(true);
    } catch (e) {
      setSaveError("Failed to save settings. Please try again.");
    } finally {
      setSaving(false);
      setTimeout(() => setSaved(false), 1500);
    }
  }, [
    isLoaded,
    isSignedIn,
    user,
    gender,
    likeClothes,
    dislikeClothes,
    likeColors,
    dislikeColours,
    normalizeList,
    dispatch,
  ]);

  if(!isLoaded) {
    return <Loading />
  }

  return (
    <div className="bg-background-light font-display text-gray-800 dark:bg-background-dark dark:text-slate-100 min-h-screen flex flex-col">
      <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="max-w-2xl mx-auto">
          <BackHome />
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 mb-8 dark:text-white">
            Personalized Outfit Settings
          </h2>

          {loadError ? (
            <div className="mb-4 rounded-md bg-red-50 p-3 text-red-700 dark:bg-red-900/30 dark:text-red-300">
              {loadError}
            </div>
          ) : null}

          <div className="space-y-10">
            {/* Gender Selection */}
            <section>
              <h3 className="text-lg font-semibold text-gray-900 mb-4 dark:text-white">Gender Selection</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {["male","female","transgender","unspecified"].map((g) => (
                  <GenderOption
                    key={g}
                    name="gender"
                    value={g}
                    label={g.charAt(0).toUpperCase() + g.slice(1)}
                    checked={gender === g}
                    onChange={setGender}
                  />
                ))}
              </div>
            </section>

            {/* Clothes I Like */}
            <PreferencesList
              title="Clothes I Like"
              initialItems={likeClothes}
              placeholder="Add clothing item..."
              onChange={setLikeClothes}
            />

            {/* Clothes I Don't Like */}
            <PreferencesList
              title="Clothes I Don't Like"
              initialItems={dislikeClothes}
              placeholder="Add clothing item..."
              onChange={setDislikeClothes}
            />

            {/* Colours I Like */}
            <PreferencesList
              title="Colours I Like"
              initialItems={likeColors}
              placeholder="Add colour..."
              onChange={setLikeColors}
            />

            {/* Colours I Don't Like */}
            <PreferencesList
              title="Colours I Don't Like"
              initialItems={dislikeColours}
              placeholder="Add colour..."
              onChange={setDislikeColours}
            />

            {/* Save */}
            <div className="flex items-center justify-between pt-4">
              {saveError ? (
                <span className="text-sm text-red-600 dark:text-red-400">{saveError}</span>
              ) : saved ? (
                <span className="text-sm text-green-600 dark:text-green-400">Saved</span>
              ) : <span />}

              <button
                className="bg-primary text-white font-bold py-2 px-6 rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50"
                type="button"
                onClick={onSave}
                disabled={saving || !isLoaded || !isSignedIn}
              >
                {saving ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
