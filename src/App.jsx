import BioData from './components/BioData';

const bioDataInfo = [
  {
    name: "Raihan Chowdhury",
    imageUrl: "https://placehold.net/avatar-3.svg",
    title: "Web Developer",
    dob: "January 1, 1990",
    gender: "Male",
    nationality: "Bangladeshi",
    address: "123 Main Street, Chittagong, Bangladesh",
    email: "raihan@testmail.com",
    phone: "(123) 456-7890",
    education: [
      {
        degree: "B.Sc. in Computer Science and Engineering",
        institution: "International Chittagong University",
        year: "2012 - 2016"
      },
      {
        degree: "M.Sc. in Software Engineering",
        institution: "Dhaka University",
        year: "2017 - 2019"
      }
    ],    
    skills: ["HTML & CSS", "JavaScript", "Python", "UI/UX Design", "Project Management"]
  },
  {
    name: "John Doe",
    imageUrl: "https://placehold.net/avatar-2.svg",
    title: "Web Developer",
    dob: "January 1, 1991",
    gender: "Male",
    nationality: "British",
    address: "123 Main Street, England, UK",
    email: "john@testmail.com",
    phone: "(123) 556-12453",
    education: [
      {
        degree: "B.Sc. in Computer Science",
        institution: "Chittagong University",
        year: "2000 - 2004"
      },
      {
        degree: "M.Sc. in Software Engineering",
        institution: "International Dhaka University",
        year: "2005 - 2007"
      }
    ],
    skills: ["HTML & CSS", "JavaScript", "Python", "React", "Django"]
  }
]
function App() {
  return (
    <>
      {
        bioDataInfo.map(biodata => (          
          <BioData 
            name={biodata.name}
            imageUrl={biodata.imageUrl}
            title={biodata.title}
            dob={biodata.dob}
            gender={biodata.gender}
            nationality={biodata.nationality}
            address={biodata.address}
            email={biodata.email}
            phone={biodata.phone}
            education={biodata.education}            
            skills={biodata.skills}
          />
        ))
      }      
    </>
  )
}

export default App
