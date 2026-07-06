import React from 'react';
import Profile from './components/Profile';
import Greeting from './components/Greeting';
import Task from './components/Task';
import Counter from './components/Counter';

const App = () => {

  const handleClick = () => {
    console.log("You clicked a button");
  };

  const sum = () => {
    alert(10 + 2);
  };

  return (
    <div>
      <Profile />
      <Greeting />
      <Task />
      <Counter />

      <h1 className="text-4xl font-bold underline">
        Tailwind Sample Code
      </h1>

      {/* First Line */}
      <div style={{ marginBottom: "10px" }}>
        <button onClick={handleClick}>
          Click Me
        </button>

        <button
          onClick={() => alert("Hello")}
          style={{ marginLeft: "10px" }}
        >
          Say Hello
        </button>
      </div>

      {/* Second Line */}
      <div>
        <button onClick={sum}>
          Create Sum
        </button>
      </div>

    </div>
  );
};

export default App;