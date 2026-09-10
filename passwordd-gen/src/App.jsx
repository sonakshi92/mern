import { useState, useCallback, useEffect, useRef } from 'react'
import './App.css'

function App() {
  const [color, setColor] = useState('bg-black');
  const [length, setLength] = useState(10)
  const [isNumAllowed, setIsNumAllowed] = useState(false);
  const [isCharAllowed, setIsCharAllowed] = useState(false);
  const [password, setPassword] = useState('');
  const passwordRef = useRef(null);
  const [name, setName] = useState('');

  const passwordGenerator = useCallback(() => {
    let pass='';

    let str = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
    if (isNumAllowed) str += '0123456789';
    if (isCharAllowed) str += '!@#$%^&*()_+~`|}{[]:;?><,./-=';

    for (let i = 0; i < length; i++) {
      const char = str.charAt(Math.floor(Math.random() * str.length));
      pass += char;
    }
    setPassword(pass);

  }, [length, isNumAllowed, isCharAllowed]);

  useEffect(() => {
    passwordGenerator();
  }, [length, isNumAllowed, isCharAllowed, passwordGenerator]);

  const [user, setUser] = useState({
    name: name,
    age: 0
  });

  const [task, setTask] = useState([]);

  function addTask(newTask) {
    setTask([...task, newTask]);
  }

  function removeTask(index) {
    const newTask = [...task];
    newTask.splice(index, 1);
    setTask(newTask);
  }

  return (
    <>
    <div className={`w-screen h-screen ${color} `}>
      <h1 className='text-2xl font-bold text-center text-white'> Password Generator by: {name}</h1>
      <div className="w-full max-w-md mx-auto rounded-xl m-4 p-4 items-center justify-center bg-blue-400">
        <h1 className='text-3xl font-bold underline'>Password Generator</h1>
        <div className='flex rounded-xl shadow-md overflow-hidden items-center justify-center'>
          <input type="text" placeholder='Generated Password' className='p-2 m-2 rounded-md bg-white outline-none w-full ' value={password} readOnly  ref={passwordRef}/>
          <button className='outline-none bg-blue-700 text-white p-2 shrink-0' onClick={() => {
            setColor('bg-green-700');
            passwordRef.current.select();
            // passwordRef.current.setSelectionRange(0, 6);
            window.navigator.clipboard.writeText(password);
            // document.execCommand('copy');
            // setColor('green');
          }}>
            Copy
          </button>
        </div>
        <div>
          <input type="text" name="name" id="name" placeholder="Enter Your Name" className="p-2 m-2 rounded-md bg-white outline-none w-full" onChange={(e) => setName(e.target.value)} />
          <h1 className='text-2xl font-bold text-center text-white'>Age : {user.age}</h1>
          <button className='bg-blue-500 text-white p-2 rounded-md' onClick={() => setUser({ ...user, age: user.age + 1 })}>Increase Age</button>
        </div>
        <div className='flex text-sm gap-x-2'>
          <div className='flex items-center justify-center gap-2'>
          <input type="range" name="" id="" min="4" max="20" value={length} onChange={(e) => setLength(e.target.value)} />
          <label htmlFor="length">Length: {length}</label>
          </div>
          <div className='flex items-center justify-center gap-2'>
          <input type="checkbox" name="" id="" checked={isNumAllowed} onChange={(e) => setIsNumAllowed(e.target.checked)} />
          <label htmlFor="isNumAllowed">Allow Numbers</label>
          </div>
          <div className='flex items-center justify-center gap-2'>
          <input type="checkbox" name="" id="" checked={isCharAllowed} onChange={(e) => setIsCharAllowed(e.target.checked)} />
          <label htmlFor="isCharAllowed">Allow Special Characters</label>
          </div>
          
        </div>

      </div>

      <div className='w-full max-w-md mx-auto rounded-xl m-4 p-4 items-center justify-center bg-blue-400'>
        <h1 className='text-3xl font-bold underline'>Task List</h1>
        <div className='flex flex-col gap-y-2'>
          <input type="text" placeholder='Enter Task' className='p-2 m-2 rounded-md bg-white outline-none w-full' onKeyDown={(e) => {
            if (e.key === 'Enter') {
              addTask(e.target.value);
              e.target.value = '';
            }
          }} />
          <ul className='flex flex-col gap-y-2'>
            {task.map((t, index) => (
              <li key={index} className='flex items-center justify-between bg-white p-2 rounded-md'>
                <span>{t}</span>
                <button className='bg-red-500 text-white p-1 rounded-md' onClick={() => removeTask(index)}>Remove</button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
    </>
  )
}

export default App
