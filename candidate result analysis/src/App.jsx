
import './App.css';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis } from 'recharts';

const sectionData=[{name:'Aptitude',score:85},{name:'Technical',score:92},{name:'Communication',score:78}];
const skillData=[{name:'React',score:90},{name:'JavaScript',score:88},{name:'CSS',score:80},{name:'Problem Solving',score:84}];
const answerData=[{name:'Correct',value:42},{name:'Incorrect',value:8}];
const COLORS=['#22c55e','#ef4444'];

export default function App(){
 return (
 <div className="container">
 <h1>Candidate Result Analysis</h1>
 <div className="card total"><h2>Total Score</h2><p>85 / 100</p></div>

 <div className="grid">
 <div className="card">
 <h2>Section-wise Scores</h2>
 <ResponsiveContainer width="100%" height={250}>
 <BarChart data={sectionData}>
 <XAxis dataKey="name"/><YAxis/><Tooltip/>
 <Bar dataKey="score" />
 </BarChart>
 </ResponsiveContainer>
 </div>

 <div className="card">
 <h2>Correct vs Incorrect</h2>
 <ResponsiveContainer width="100%" height={250}>
 <PieChart>
 <Pie data={answerData} dataKey="value" outerRadius={80}>
 {answerData.map((e,i)=><Cell key={i} fill={COLORS[i]} />)}
 </Pie>
 <Tooltip/>
 </PieChart>
 </ResponsiveContainer>
 </div>
 </div>

 <div className="card">
 <h2>Skill-wise Performance</h2>
 {skillData.map(skill=>(
 <div key={skill.name} className="skill">
 <span>{skill.name}</span>
 <div className="bar"><div className="fill" style={{width:`${skill.score}%`}}></div></div>
 <span>{skill.score}%</span>
 </div>
 ))}
 </div>
 </div>
 )
}
