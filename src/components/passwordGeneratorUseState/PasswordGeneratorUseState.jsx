import "react";
import { useState, useEffect, useCallback, useRef } from "react";

function PasswordGeneratorUseState() {
  const [length, setLength] = useState(6);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(false);
  const [password, setPassword] = useState("");
  const [isCopied, setIsCopied] = useState(false);
  const passwordRef = useRef(null);

  const generatePassword = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if (numberAllowed) str += "0123456789";
    if (charAllowed) str += "!@#$%^&*()_+-=[]{}|;:',.<>?/`~\"";

    for (let i = 0; i < length; i++) {
      const char = Math.floor(Math.random() * str.length + 1);
      pass += str.charAt(char);
    }
    setPassword(pass);
  }, [charAllowed, numberAllowed, length]);

  const handlecopyPasswordToClipboard = () => {
    window.navigator.clipboard.writeText(password);
    passwordRef.current?.select();
    setIsCopied(true);
    setTimeout(() => {
      setIsCopied(false);
    }, 1000);
  };

  useEffect(() => {
    generatePassword();
  }, [generatePassword]);

  return (
    <div className="w-full max-w-lg mx-auto shadow-md rounded-lg px-4 py-3 my-8 bg-gray-700 text-orange-500">
      <h1 className="text-white text-center my-3">
        Password Generator - using useState
      </h1>

      <div className="flex shadow rounder-lg overflow-hidden mb-4">
        <input
          type="text"
          value={password}
          className="outline-none w-full py-1 px-3"
          placeholder="Password"
          readOnly
          ref={passwordRef}
          id="passwordDisplay"
        />
        <button
          onClick={handlecopyPasswordToClipboard}
          className={`outine-none text-white px-3 py-0.5 shrink-0 cursor-pointer transition ease-in 0.3s
              ${isCopied ? "bg-green-500" : "bg-blue-700"}`}
        >
          {isCopied ? "Copied!" : "Copy"}
        </button>
      </div>
      <div className="flex text-sm gap-x-2">
        <div className="flex items-center gap-x-1">
          <input
            type="range"
            min={4}
            max={50}
            value={length}
            className="cursor-pointer"
            onChange={(e) => setLength(e.target.value)}
            name=""
            id="passwordLengthInput"
          />
          <label htmlFor="passwordLengthInput">Length {length}</label>
        </div>
        <div className="flex items-center gap-x-1">
          <input
            type="checkbox"
            defaultChecked={numberAllowed}
            onChange={() => {
              setNumberAllowed((prev) => !prev);
            }}
            name="numberAllowed"
            id="numberAllowedInput"
          />
          <label htmlFor="numberAllowedInput">Numbers</label>
        </div>
        <div className="flex items-center gap-x-1">
          <input
            type="checkbox"
            defaultChecked={charAllowed}
            onChange={() => {
              setCharAllowed((prev) => !prev);
            }}
            name="characterAllowed"
            id="characterAllowedInput"
          />
          <label htmlFor="characterAllowedInput">Characters</label>
        </div>
      </div>
    </div>
  );
}
export default PasswordGeneratorUseState;
