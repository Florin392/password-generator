import { useState, useEffect, useRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  setPasswordCopyStatus,
  generatePassword,
  updatePasswordLength,
  toggleNumbers,
  toggleChars,
} from "../../store/passwordSlice";

function PasswordGeneratorRedux() {
  const {
    passwordLength,
    includeNumbers,
    includeSpecialChars,
    generatePassword: generatedPassword,
    isPasswordCopied,
  } = useSelector((state) => state.passwordGenerator);

  const dispatch = useDispatch();
  const passwordInputRef = useRef(null);
  const isFirstRender = useRef(true);

  // Local state for the slider value
  const [sliderValue, setSliderValue] = useState(passwordLength);

  // Debounce effect for the password length update
  const timeoutRef = useRef(null);

  const handlePasswordCopy = () => {
    window.navigator.clipboard.writeText(generatedPassword);
    passwordInputRef.current?.select();
    dispatch(setPasswordCopyStatus(true));

    setTimeout(() => {
      dispatch(setPasswordCopyStatus(false));
    }, 1000);
  };

  // Handle slider change and update the local state value
  const handleSliderChange = (e) => {
    const newValue = Number(e.target.value);
    setSliderValue(newValue);
  };

  const handleToggleNumbers = () => {
    dispatch(toggleNumbers());
    dispatch(generatePassword());
  };

  const handleToggleChars = () => {
    dispatch(toggleChars());
    dispatch(generatePassword());
  };

  // Debounced redux call to update password length after user stops interacting
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    // Clear the previous timeout
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    // Set timeout to update password length in Redux after 500ms
    timeoutRef.current = setTimeout(() => {
      dispatch(updatePasswordLength(sliderValue)); // Update password length after debounce
    }, 300);

    // Cleanup on component unmount
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [sliderValue, dispatch]);

  // Generate password after the length is updated
  useEffect(() => {
    // Only generate password once after the password length is updated
    dispatch(generatePassword());
  }, [passwordLength, dispatch]);

  return (
    <div className="w-full max-w-lg mx-auto shadow-md rounded-lg px-4 py-3 my-8 bg-gray-700 text-orange-500">
      <h1 className="text-white text-center my-3">
        Password Generator - using Redux
      </h1>

      <div className="flex shadow rounded-lg overflow-hidden mb-4">
        <input
          type="text"
          value={generatedPassword}
          className="outline-none w-full py-1 px-3"
          placeholder="Generated Password"
          readOnly
          ref={passwordInputRef}
          id="passwordOutput"
        />
        <button
          onClick={handlePasswordCopy}
          className={`outline-none text-white px-3 py-0.5 shrink-0 cursor-pointer transition ease-in 0.3s
              ${isPasswordCopied ? "bg-green-500" : "bg-blue-700"}`}
        >
          {isPasswordCopied ? "Copied!" : "Copy"}
        </button>
      </div>

      <div className="flex text-sm gap-x-2">
        <div className="flex items-center gap-x-1">
          <input
            type="range"
            min={4}
            max={50}
            value={sliderValue}
            className="cursor-pointer"
            onChange={handleSliderChange}
            id="lengthSlider"
            aria-labelledby="lengthSliderLabel"
          />
          <label htmlFor="lengthSlider" id="lengthSliderLabel" className="pr-1">
            Length: {sliderValue}
          </label>
        </div>

        <div className="flex items-center gap-x-1">
          <input
            type="checkbox"
            checked={includeNumbers}
            onChange={handleToggleNumbers}
            id="numberToggle"
          />
          <label htmlFor="numberToggle">Numbers</label>
        </div>
        <div className="flex items-center gap-x-1">
          <input
            type="checkbox"
            checked={includeSpecialChars}
            onChange={handleToggleChars}
            id="specialCharToggle"
          />
          <label htmlFor="specialCharToggle">Characters</label>
        </div>
      </div>
    </div>
  );
}

export default PasswordGeneratorRedux;
