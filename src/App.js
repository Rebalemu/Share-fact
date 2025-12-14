import { useEffect, useState } from "react";
import supabase from "./supabase";
import "./style.css";





const initialFacts = [
  {
    id: 1,
    text: "React is being developed by Meta (formerly facebook)",
    source: "https://opensource.fb.com/",
    category: "technology",
    votesInteresting: 24,
    votesMindblowing: 9,
    votesFalse: 4,
    createdIn: 2021,
  },
  {
    id: 2,
    text: "Millennial dads spend 3 times as much time with their kids than their fathers spent with them. In 1982, 43% of fathers had never changed a diaper. Today, that number is down to 3%",
    source:
      "https://www.mother.ly/parenting/millennial-dads-spend-more-time-with-their-kids",
    category: "society",
    votesInteresting: 11,
    votesMindblowing: 2,
    votesFalse: 0,
    createdIn: 2019,
  },
  {
    id: 3,
    text: "Lisbon is the capital of Portugal",
    source: "https://en.wikipedia.org/wiki/Lisbon",
    category: "society",
    votesInteresting: 8,
    votesMindblowing: 3,
    votesFalse: 1,
    createdIn: 2015,
  },
];


function App(){
  const [showForm, setShowForm] = useState(false);
  const [facts, setFacts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [currentCategory, setCurrentCategory] = useState("all");

  useEffect(function() {
    async function getFacts() {
    setIsLoading(true);

    let query = supabase.from('facts').select('*');
    if (currentCategory !== "all") query=query.eq
    ('category', currentCategory);
    
    const { data: facts, error } = await query
  .order('like', { ascending: false })
  .limit(1000);

    if (!error)  setFacts(facts);
    else alert("There was a problem getting the data !");

 
  setIsLoading(false);

    }
    getFacts();
    


  },[currentCategory]);
  return(
    <>
    <Header showForm={showForm} setShowForm={setShowForm}/>
    {showForm?<NewFactForm setFacts={setFacts} setShowForm={setShowForm}/>:null}    
    <main className="main">
    <CategoryFilter setCurrentCategory={setCurrentCategory}/>
    {isLoading ? <Loader/> : <FactList facts={facts } setFacts={setFacts}/>}
    
    
    </main>
  
    </>
  );
}
export default App;

function Loader(){
  return(
    <p className="message">Loading...</p>
  );
}
function Header({showForm,setShowForm}) {
  return(
    <header className="header">
        <div className="logo">
            <img src="logo.png" alt="share intresting fact logo" height="68" width="68"/>
            <h1>Share Interesting Facts</h1>
        </div>
        <button className="btn btn-large btn-share-fact"
        onClick={()=>setShowForm((show)=>!show)}>{showForm?"close":"share a fact"}</button>
    </header>

  );
}

const CATEGORIES = [
  { name: "technology", color: "#3b82f6" },
  { name: "science", color: "#16a34a" },
  { name: "finance", color: "#ef4444" },
  { name: "society", color: "#eab308" },
  { name: "entertainment", color: "#db2777" },
  { name: "health", color: "#14b8a6" },
  { name: "history", color: "#f97316" },
  { name: "news", color: "#8b5cf6" },
];

function isValidHttpUrl(string) {
  let url;
  
  try {
    url = new URL(string);
  } catch (_) {
    return false;  
  }

  return url.protocol === "http:" || url.protocol === "https:";
}
function NewFactForm({setFacts ,setShowForm}){
  const [text, setText] = useState("");
  const [source, setSource] = useState("");
  const [category, setCategory] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  const textLength = text.length;

  async function handleSubmit(e) {
    e.preventDefault();
    
    if( text && isValidHttpUrl(source) && category && textLength <= 200){
      // const NewFact = {
      //   id: Math.round(Math.random() * 1000000),
      //   text,
      //   source,
      //   category,
      //   votesInteresting: 0,
      //   votesMindblowing: 0,
      //   votesFalse: 0,
      //   createdIn: new Date().getFullYear(),
      // };

      // upload new fact to upload and recive new fact to state
      setIsUploading(true);
      const{ data: NewFact, error } = await supabase.from("facts")
      .insert([{text,source,category}]).select();
      setIsUploading(false); 
      // add the new fact to the to UI: add it to the state
     if(!error) setFacts((facts)=> [NewFact[0], ...facts]);
      // reset the form
      setText("");
      setSource("https://example.com");
      setCategory("");
      // close the form
      setShowForm(false);
    }
  }
  

return(
  <form className="fact-form" onSubmit={handleSubmit}>
    <input type="text" 
    placeholder="share a fact with the world..." 
    value={text}
    onChange={(e)=>setText(e.target.value)}
    disabled={isUploading}/>
      <span>{200-textLength}</span>
      <input type="text" 
      placeholder="Trustworthy source"
      value={source}
      onChange={(e)=>setSource(e.target.value)}
      disabled={isUploading}/>
      <select value={category} onChange={(e)=>setCategory(e.target.value)}
      disabled={isUploading}
      name="category"> 
          <option value="">choose category</option>
        {CATEGORIES.map((cat) => (
          <option key={cat.name} value={cat.name}> {cat.name.toUpperCase() }</option>))}
      </select>
      <button className ="btn btn-large" disabled={isUploading}>Post</button></form>
);
}



function CategoryFilter({setCurrentCategory}){
  return(
    <aside><ul>
      <li className="category"><button 
      className="btn btn-all-category"
      onClick={()=>setCurrentCategory("all")}
      >All</button></li>
      {CATEGORIES.map((cat)=>(
      <li key={cat.name} className="category"><button 
      className="btn btn-category"
      style={{backgroundColor: cat.color}}
      onClick={()=>setCurrentCategory(cat.name)}
      >{cat.name}</button></li>
    ))}
      </ul></aside>
  );
}
function FactList({facts, setFacts}){
  if(facts.length === 0)
    return(
      <p className="message">No facts found for this 
    category yet! Create your own ✌🏾</p>
    );

  return(

    <section className="section"><ul className="fact-list">
      {facts.map((fact) => ( 
      <Fact key={fact.id}   fact={fact} setFacts={ setFacts}/>
    ))}
      </ul>
      <p>There are {facts.length} facts on the database. Add your own! </p>
      </section>
  );
}

function Fact({fact, setFacts}){
  const [isUpdating, setIsUpdating] = useState(false);
  const isDisputed = fact.like + fact.mindblowing < fact.dislike;

  async function handleReaction(columnName) {
      const{ data: updatedFact, error } = await supabase
      .from("facts")
      .update({[columnName]: fact[columnName] +1 })
      .eq("id", fact.id)
      .select();
    setIsUpdating(true);

    if(!error) 
      // update the fact in the UI
      setFacts((facts) => facts.map((f) => f.id === fact.id ? updatedFact[0] : f));
  }

  return (
    <li className="facts">
                    <p > 
                    {isDisputed ? <span className="disputed">[💀Disputed]</span> : null}
                      {fact.text}
                        <a className="source" href={fact.source}>(source)</a>
                    </p>
                    <span className="tag" style={{backgroundColor: CATEGORIES.find( (category) => category.name === fact.category).color }}>{fact.category}</span>
                    <div className="reactions">
                        <button onClick={()=>handleReaction("like")} disabled={isUpdating}>👍🏾 {fact.like}</button>
                        <button onClick={()=>handleReaction("mindblowing")} disabled={isUpdating}>🤯  {fact.mindblowing}</button>
                        <button onClick={()=>handleReaction("dislike")} disabled={isUpdating}>👎🏾  {fact.dislike}</button>
                    </div>
                </li>
  )
}