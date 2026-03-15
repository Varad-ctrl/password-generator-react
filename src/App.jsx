import { useState, useCallback, useEffect, useRef } from "react";

function App() {

  const [length, setLength] = useState(10);
  const [isNumberAllowed, setIsNumberAllowed] = useState(false);
  const [isCharAllowed, setIsCharAllowed] = useState(false);
  const [password, setPassword] = useState("");

  const passwordRef = useRef(null);

  const passwordGenerator = useCallback(() => {

    let pass = "";
    let str = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";

    if (isNumberAllowed) str += "0123456789";
    if (isCharAllowed) str += "!@#$%^&*()_+-={}[]";

    for (let i = 0; i < length; i++) {
      let charIndex = Math.floor(Math.random() * str.length);
      pass += str.charAt(charIndex);
    }

    setPassword(pass);

  }, [length, isNumberAllowed, isCharAllowed]);

  useEffect(() => {
    passwordGenerator();
  }, [length, isNumberAllowed, isCharAllowed, passwordGenerator]);

  const copyPassword = useCallback(() => {
    if (passwordRef.current) {
      passwordRef.current.select()
      document.execCommand("copy")
    }
  }, [])

  return (

    <div className="min-h-screen flex items-center justify-center bg-gray-200">

      <div className="bg-slate-700 w-[600px] p-10 rounded-2xl shadow-xl">

        <h1 className="text-white text-3xl font-semibold text-center mb-8">
          Password Generator
        </h1>

        <div className="flex mb-8">

          <input
            type="text"
            value={password}
            readOnly
            ref={passwordRef}
            className="flex-1 px-5 py-3 rounded-l-full bg-gray-100 text-orange-500 outline-none text-lg"
          />

          <button
            onClick={copyPassword}
            className="bg-blue-600 text-white px-6 rounded-r-full hover:bg-blue-700 transition"
          >
            Copy
          </button>

        </div>

        <div className="flex items-center justify-between gap-4">

          <input
            type="range"
            min={6}
            max={30}
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
            className="w-44 accent-blue-500"
          />

          <span className="text-white text-lg">
            Length: {length}
          </span>

          <label className="flex items-center gap-2 text-orange-400 text-lg">
            <input
              type="checkbox"
              checked={isNumberAllowed}
              onChange={() => setIsNumberAllowed(prev => !prev)}
            />
            Numbers
          </label>

          <label className="flex items-center gap-2 text-orange-400 text-lg">
            <input
              type="checkbox"
              checked={isCharAllowed}
              onChange={() => setIsCharAllowed(prev => !prev)}
            />
            Characters
          </label>

        </div>

      </div>

    </div>

  );
}

export default App;