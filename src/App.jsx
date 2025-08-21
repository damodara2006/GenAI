import React, { useRef, useState , useEffect} from 'react'
import OpenAI from "openai"
import dotenv from "dotenv"
function App() {

  
  let client = new OpenAI({
    apiKey: import.meta.env.VITE_APP_OPEN_API_KEY , dangerouslyAllowBrowser:true,
    // baseURL: "https://studa-may1hibn-northcentralus.openai.azure.com/"
  })

  const [messages, setmessages] = useState([])
  const value = useRef("")

  

  const handle = async () => {
  
   
    // console.log(value.current.value)
    try {
      let val = value.current.value

      console.log(val)
      setmessages((prev)=>[...prev, {role:"user", messages:val}])
      let res = await client.chat.completions.create({
        model: "gpt-4o-mini",
        messages:[{role:'user', content:value.current.value}]
        // instructions: 'You are a coding assistant that talks like a pirate',
        // input: 'Are semicolons optional in JavaScript?',
      })
      setmessages((prev) => [...prev, { role: "bot", messages: res.choices[0].message.content }])
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    const inputField = value.current;

    const onEnter = (e) => {
      if (e.code === 'Enter') {
        handle();
      }
    };

    inputField.addEventListener('keydown', onEnter);

    return () => {
      inputField.removeEventListener('keydown', onEnter);
    };
  }, []);



 
  return (
    <div>
      <input id='btn' type="text" ref={value}  />
      <button onClick={handle} >Send</button>
      {
        console.log(client)
        
      }
      <ul >
        {messages.map((data, key) => {
          let d = data.role == 'user' ? 'flex-end' : 'felx-start'
          let color = (data.role == 'user') ? 'grey' : 'pink'
          console.log(d)
         return <li style={{ display: 'flex', width: '30%' , padding:'10px', borderRadius:'5px', marginBottom:"5px", backgroundColor:color , right: '0px', justifyContent: d, }} key={key}>{data.messages}</li>
        })}
      </ul>
    </div>
  )
}

export default App
