import { useEffect, useState } from 'react' 
import { Sidebar } from './Layout';

export default function Test() {

    const [dbtext, setDBText] = useState("");

    function getDBText() {
    fetch("http://localhost:3300/test").then(async (res) => {
        const data = await res.json();
        setDBText(data);
    });
    }

    useEffect(() => {
    getDBText();
    }, []);

  function patchDBText() {
    console.log("aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa")
    fetch("http://localhost:3300/test",
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          text : dbtext
        }),
      });
  }

    return (
      <div id="wrap">
        <main>
            <h1>Testing</h1>
            <input type="text" onChange={(e) => setDBText(e.target.value)}></input><br></br>
            <button style={{backgroundColor: "lightgreen"}} onClick={getDBText}>GET</button>
            <button style={{backgroundColor: "pink"}} onClick={patchDBText}>PATCH</button><br></br>
            <p>Current value: <span>{dbtext.text}</span></p>
        </main>
      </div>
    );
}
