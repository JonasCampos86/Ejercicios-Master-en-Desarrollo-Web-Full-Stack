import "./App.css";

const App = () => {
  const items = ["React", "JavaScript" ,"Mi prima de murcia"
  ]

  return (
    <div>
      <ul>
        {items.map((item, index)=>
          <li key={index}>{item}</li>
         )}
      </ul>
    </div>
  )
};



export default App
