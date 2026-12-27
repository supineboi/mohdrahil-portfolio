import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  FiArrowRight, FiCheck, FiCode, FiMonitor, FiMoon, FiSun, FiZap,
} from 'react-icons/fi';
import { COLOR_PALETTES } from '../../hooks/useTheme';

const themeOptions = [
  { value: 'light', label: 'Light', Icon: FiSun },
  { value: 'dark', label: 'Dark', Icon: FiMoon },
  { value: 'system', label: 'System', Icon: FiMonitor },
];

const loadingMessages = [
  'Setting the scene for your first visit...',
  'Picking a little mood...',
  'Tuning the tiny details...',
  'Making the pixels feel right...',
  'Wiring up the good stuff...',
  'Wiring up the pixels. Hang tight.',
  'Booting the good stuff...',
  'Tuning the tiny details...',
  'Almost ready to scroll...',
  "Final pixel. You're up next.",
];

function InitialLoader({
  secondsRemaining,
  loadingDuration,
  isEngaged,
  showCustomization,
  onCustomize,
  onEnter,
  themePreference,
  onThemePreferenceChange,
  palettePreference,
  onPalettePreferenceChange,
}) {
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    if (!showCustomization) return undefined;

    const messageInterval = window.setInterval(() => {
      setMessageIndex(index => (index + 1) % loadingMessages.length);
    }, 1_000);
    return () => window.clearInterval(messageInterval);
  }, [showCustomization]);

  const loadingMessage = showCustomization
    ? loadingMessages[messageIndex]
    : loadingMessages[loadingMessages.length - secondsRemaining];

  return (
    <div
      className="initial-loader"
    >
      <motion.div
        className={`loader-console ${showCustomization ? '' : 'loader-console-simple'}`}
        animate={{ opacity: isEngaged ? 1 : secondsRemaining / loadingDuration }}
        transition={{ duration: 0.6, ease: 'linear' }}
      >
        <div className="loader-topbar" aria-hidden="true">
          <span><i /> RAHIL.OS</span>
          <span>BOOT SEQUENCE / 01</span>
        </div>
        <div className="loader-layout">
          <div className="loader-content">
            <div className="loader-glyph" aria-hidden="true"><FiCode /></div>
            <p className="loader-kicker"><FiZap aria-hidden="true" /> GOOD VIBES / GREAT CODE</p>
            <h1>Building<br /><span>your next scroll.</span></h1>
            <p className="loader-message">{loadingMessage}</p>
            <div
              className={`loader-progress ${showCustomization ? 'loader-progress-indeterminate' : ''}`}
              aria-hidden="true"
            >
              <span
                style={showCustomization ? undefined : {
                  transform: `scaleX(${(loadingDuration - secondsRemaining) / loadingDuration})`,
                }}
              />
            </div>
            <div className="loader-foot">
              <span>PORTFOLIO.EXE</span>
              <span className="loader-countdown" aria-live="polite">
                <strong>{isEngaged ? 'READY' : showCustomization ? 'NO RUSH' : secondsRemaining}</strong>
                {!isEngaged && !showCustomization && ' SEC'}
              </span>
            </div>
          </div>

          {showCustomization && <section className="loader-customize" aria-labelledby="loader-customize-title">
            <p className="loader-customize-kicker"><span>01</span> YOUR SPACE, YOUR RULES</p>
            <h2 id="loader-customize-title">Make it yours<span>.</span></h2>
            <p className="loader-customize-copy">Pick a color mood and lighting before the first scroll.</p>

            <p className="loader-choice-label">LIGHTING</p>
            <div className="loader-mode-options" role="group" aria-label="Choose light, dark, or system mode">
              {themeOptions.map(({ value, label, Icon }) => (
                <button
                  key={value}
                  className="loader-mode-option"
                  type="button"
                  aria-pressed={themePreference === value}
                  onClick={() => {
                    onThemePreferenceChange(value);
                    onCustomize();
                  }}
                >
                  <Icon aria-hidden="true" />
                  {label}
                  {themePreference === value && <FiCheck className="loader-option-check" aria-hidden="true" />}
                </button>
              ))}
            </div>

            <p className="loader-choice-label">COLOR MOOD</p>
            <div className="loader-palette-options" role="group" aria-label="Choose a color palette">
              {COLOR_PALETTES.map(({ id, label, swatches }) => (
                <button
                  key={id}
                  className="loader-palette-option"
                  type="button"
                  aria-pressed={palettePreference === id}
                  onClick={() => {
                    onPalettePreferenceChange(id);
                    onCustomize();
                  }}
                >
                  <span className="loader-palette-swatches" aria-hidden="true">
                    {swatches.map(color => <i key={color} style={{ backgroundColor: color }} />)}
                  </span>
                  <span>{label}</span>
                  {palettePreference === id && <FiCheck className="loader-option-check" aria-hidden="true" />}
                </button>
              ))}
            </div>

            <button className="loader-enter-button" type="button" onClick={onEnter}>
              Enter the portfolio <FiArrowRight aria-hidden="true" />
            </button>
            <p className="loader-saved-note">
              {isEngaged ? 'Saved instantly. No rush.' : 'Your choices save automatically'}
            </p>
          </section>}
        </div>
      </motion.div>
    </div>
  );
}

export default InitialLoader;
