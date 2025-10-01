import React, { useState, useContext } from 'react'
import { userContext } from '../../App';
import { Link } from 'react-router-dom';
import { ArrowLeftRight, LogIn, LogOut, Menu } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { username_context } from '../../App';



const skillsOptions = [
	// Programming & Tech
	"React", "Node.js", "MongoDB", "Angular", "Express", "MySQL", "Vue.js", "Django", "PostgreSQL",
	"JavaScript", "TypeScript", "Python", "Java", "C++", "C#", "PHP", "Ruby", "Go", "Rust",
	"HTML", "CSS", "SASS", "SCSS", "Bootstrap", "Tailwind CSS", "Material-UI", "Styled Components",
	"Next.js", "Nuxt.js", "Gatsby", "Svelte", "Ember.js", "Backbone.js", "jQuery",
	"Redux", "MobX", "Vuex", "NgRx", "GraphQL", "Apollo", "REST API",
	"AWS", "Azure", "Google Cloud", "Docker", "Kubernetes", "Jenkins", "GitLab CI/CD",
	"Firebase", "Supabase", "Prisma", "Sequelize", "TypeORM", "Mongoose",
	"Jest", "Cypress", "Mocha", "Chai", "Enzyme", "React Testing Library",
	"Webpack", "Vite", "Parcel", "Babel", "ESLint", "Prettier",
	"Machine Learning", "Data Science", "TensorFlow", "PyTorch", "Pandas", "NumPy",
	"Blockchain", "Solidity", "Web3", "Ethereum", "Bitcoin",
	"DevOps", "Linux", "Bash", "PowerShell", "Ansible", "Terraform",
	
	// Languages (Human)
	"English", "Mandarin", "Spanish", "French", "German", "Japanese", "Korean", "Hindi", "Arabic", "Portuguese", 
	"Italian", "Russian", "Bengali", "Urdu", "Turkish",
	
	// Design & Creative
	"Figma", "Sketch", "Adobe XD", "Photoshop", "Illustrator", "After Effects", "Blender", "Canva", "UI/UX Design", "3D Modelling",
	
	// Business & Productivity
	"Project Management", "Agile", "Scrum", "Kanban", "Business Analysis", "Microsoft Excel", "Power BI", "Tableau",
	"SQL for Analytics", "Statistics", "Financial Modelling", "Market Research",
	
	// Communication & Soft Skills
	"Public Speaking", "Presentation Skills", "Negotiation", "Leadership", "Teamwork", "Problem Solving", "Critical Thinking", "Time Management",
	
	// Other Practical Skills
	"Digital Marketing", "SEO", "Content Writing", "Copywriting", "Video Editing", "Photography", "Customer Service",
	"Sales", "Networking", "Entrepreneurship"
  ];

export default function Nav() {
	const [downdrop, setdowndrop] = useState(false)

	const { user_id } = useContext(username_context)
	const navigator = useNavigate()

	const { selectedSkill, setSelectedSkill } = useContext(userContext);
	const { searchPerson, setSearchPerson } = useContext(userContext);




	return (

		// hover:bg-gradient-to-r hover:from-[#C3438F] hover:to-[#64053E] hover:text-white transition duration-1000 cursor-pointer">
		<nav className=' bg-custom flex flex-row justify-around items-center sticky top-0 shadow-lg text-black py-1'>
			<div className='flex flex-row gap-2 items-center'>
				<ArrowLeftRight size={32} strokeWidth={2} className='bg-gray-950 text-white rounded-full p-1' />
				<h2 className="text-lg font-bold max-[500px]:hidden">
					ArteSwap
				</h2>

			</div>
			<div className='flex flex-row justify-center h-1/4 items-center'>
				<input
					type="text"
					placeholder="Search for a person"
					className="p-1 w-auto m-2 border-1 border-orange-100 rounded-full placeholder:text-sm px-1 placeholder:text-black text-normal placeholder:font-extralight"
					onChange={(e) => {
						setSearchPerson(e.target.value);
					}}
				/>
				<select className='display:none max-w-fit p-1 h-1/2 rounded-full  font-extralight text-sm text-black max-sm:w-5 max-sm:h-6  max-sm:text-center' id="skillSelect" value={selectedSkill} onChange={event => setSelectedSkill(event.target.value)}>
					<option value="" className=''>Skills</option>
					{skillsOptions.map(skill => (
						<option key={skill} value={skill} className='text-black'>{skill}</option>
					))}
					   
				</select>
			</div>
			<ul className='flex flex-row justify-between max-w-fit gap-6 max-[906px]:hidden text-lg font-bold'>
				<div className="rounded-xl max-w-fit px-2  transition duration-500 cursor-pointer hover:scale-105">
					<Link to='/'>Home</Link>
				</div>
				<div className="rounded-xl max-w-fit px- transition duration-500 cursor-pointer hover:scale-105">
					<Link to='/req'>Requests</Link>
				</div>
				<div className="rounded-xl max-w-fit px- transition duration-500 cursor-pointer hover:scale-105">
					<Link to='/friendlist'>Friend list</Link>
				</div>
				<div className="rounded-xl max-w-fit px- transition duration-500 cursor-pointer hover:scale-105">
					<Link to='/profile'>Profile</Link>
				</div>
				<div>{
					user_id.length == 0 ?  <button onClick={()=>navigator('/auth')}><LogIn /></button> : <button onClick={() => { localStorage.removeItem('user_id'); navigator('/auth') }}> <LogOut /></button>
				}

				</div>

			</ul>
			<div className="nav-bar  min-[906px]:relative hidden  max-[906px]:flex max-[906px]:flex-row max-[906px]:justify-center">

				< button className={downdrop ? 'text-custom-blue font-bold' : ''} onClick={() => { setdowndrop(!downdrop); console.log(downdrop); }}>
					<Menu />


				</button>
				{downdrop ?
					<nav className=' box-border flex flex-col justify-center items-center gap-2 py-2 w-36 shadow-lg absolute -right-2 top-9 z-index-3 bg-custom rounded-lg opacity-90
					' >
						<div className='flex flex-col gap-1'>
							<div className="rounded-xl max-w-fit px-2 hover:font-bold ">
								<Link to='/'>Home</Link>
							</div>
							<div className="rounded-xl max-w-fit px-2 hover:font-bold ">
								<Link to='/req'>Requests</Link>
							</div>
							<div className="rounded-xl max-w-fit px-2 hover:font-bold ">
								<Link to='/friendlist'>Friend list</Link>
							</div>
							<div className="rounded-xl max-w-fit px-2 hover:font-bold ">
								<Link to='/profile'>Profile</Link>
							</div>
							<div>{
								user_id.length == 0 ? <button className="rounded-xl max-w-fit px-2 hover:font-bold " onClick={()=>navigator('/auth')}><LogIn size={17}/></button> : <button className="rounded-xl max-w-fit px-2 hover:font-bold " onClick={() => { localStorage.removeItem('user_id'); navigator('/auth') }}> <LogOut size={17}  /></button>
							}

							</div>


						</div>
					</nav> : null}

			</div>


		</nav>
	);
}