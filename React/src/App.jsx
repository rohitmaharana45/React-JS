import Card from './components/Card'
const App = () => {
    const jobOpenings = [
  {
    brandLogo: "https://media.wired.com/photos/5926ffe47034dc5f91bed4e8/3:2/w_2560%2Cc_limit/google-logo.jpg",
    companyName: "Google",
    datePosted: "5 days ago",
    post: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$45/hr",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://1000logos.net/wp-content/uploads/2016/10/Amazon-logo-meaning.jpg",
    companyName: "Amazon",
    datePosted: "2 days ago",
    post: "React Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$50/hr",
    location: "Bengaluru, India"
  },
  {
    brandLogo: "https://cdn.pixabay.com/photo/2021/12/14/22/29/meta-6871457_1280.png",
    companyName: "Meta",
    datePosted: "1 week ago",
    post: "Full Stack Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$80/hr",
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://images.seeklogo.com/logo-png/15/1/apple-logo-png_seeklogo-158010.png",
    companyName: "Apple",
    datePosted: "3 days ago",
    post: "UI Engineer",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$55/hr",
    location: "Pune, India"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS7e1AUwm9Z454JBzN3Pr3dLe60i9Z7LvPwWw&s",
    companyName: "Netflix",
    datePosted: "2 weeks ago",
    post: "Backend Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$90/hr",
    location: "Chennai, India"
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Microsoft_logo.svg/3840px-Microsoft_logo.svg.png",
    companyName: "Microsoft",
    datePosted: "4 days ago",
    post: "Software Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$65/hr",
    location: "Noida, India"
  },
  {
    brandLogo:"data:image/png;base64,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" ,
    companyName: "OpenAI",
    datePosted: "6 days ago",
    post: "AI Engineer",
    tag1: "Remote",
    tag2: "Senior Level",
    pay: "$120/hr",
    location: "Remote"
  },
  {
    brandLogo: "data:image/png;base64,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",
    companyName: "NVIDIA",
    datePosted: "10 days ago",
    post: "Machine Learning Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$95/hr",
    location: "Bengaluru, India"
  },
  {
    brandLogo: "data:image/png;base64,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",
    companyName: "Adobe",
    datePosted: "3 weeks ago",
    post: "Frontend Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$60/hr",
    location: "Gurugram, India"
  },
  {
    brandLogo: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJgAAACUCAMAAABY3hBoAAAAZlBMVEUAAAD////7+/vc3NwhISGKiop3d3fi4uJxcXH4+Pg4ODhkZGQyMjLo6Ojs7OxqamopKSny8vKQkJDJyclCQkK/v7+EhIQ9PT25ublJSUmXl5cMDAx+fn7U1NSnp6dXV1caGhqwsLBuQY5oAAADn0lEQVR4nO2ciXKrIBRAQRO3KErcTaLJ///kkwsaUNNJs1TnzT0zHYmonLDbUgjt4UeyIY5cOJH+J6rXdjGpIylmJ2ubTElsECvX9piTCbFmbYslGkpYtrbEEhkj+doOy+SkWFthmYJssOoLSnJaW2GZjWohCIIgCIIgCIIgCIIgCIIgCIIgyAtcw55gfjoQ50VIBIIV/kbmsSiK+Oz0WZyOREgc3cOfexGHwqqMKXtx1hIhCMR/7vWcmI9id1Dst6DYb/kPxJJze+Gc2e05nD+mLm4Xxll6jO+DxMkrimLfX1yf21vVfUuscemAe5tcneRsiLPsca3ODu44kAYiz18R6+IxZcDf6xcfjThqq4V9O1t86lJ51vmK2M2nE7TVaLdpnF9rYsrrO2JDEaZ5ntrqw1iclfwcaZF+dxcDOOfe18SiM8yOQkdVNk+7kloNrJvbqUjbEEudrut+u0DyWTFLK7vGglwAlVrm5b2hVmN+KjH/tZVrz4oZKxxlbW9FMBchpvcFUKl4OIpNm/BnxSZPl9nSl07ga6Wq4OqLSLH5JPSTYv6kT+0g8ULlnb1wb3pSYi9m2JNi7TQesuyijvsk0AgPvvwqUuzV0ew5sVm3Dbe5ZHeB9uqaQNsIlNirrwtPifHZIu0E6nwQmgOCTvcnYvP3OxDLfhCL3xSLoVnNVhW3T+VYGUZfExvbl0lqiFmz8SSGunVNIO29N8dJ3hSTd18mZ6/UEHvQKm11fLC8/D0x1VFPpnHHiRi7mvEZU7oNxH5FrIOUUzNdPhF72PMn/jxDr+VHxOQIYhaHmhboY6UxnZJNGda7w1jpGxm+Z85HxDyVJ+O8pB4m0ca0R/s/GCg/VfxysNSTF9WgSj4gdlJzTFsmHbScLonRVCUR51TPY2lp5Tv1rWAsgNb0rhghYy/pu8yid6YzWD9t23TQHv9xQc1gaXRrmkrF+tlHxMp5/30zxPxqdsGQQ0RVMwN9av3er9ZS88Fu7ZhincfNlI22UpiRYsrzKTHiuXqqCSkgNIj1T8/0TEsn3V7WajXAHhqwfK98+yW+ruyIschO4bnlWSBCRX90RCMLm/4CztxLu/Recahst5/+XNr7eH+K+1uLhdf2X5OU5c/vMkndldeHsafd7mEcgiAIgiAIgiAIgiAIgiAIgiAIgvxPbHQHstN2t5Lb7OZ7m92ucLMbPG52S8yF1Wvrk21721UabSzPho1qKWWb6jMKWLnzD0e+LH3CxByWAAAAAElFTkSuQmCC",
    companyName: "Uber",
    datePosted: "1 day ago",
    post: "Java Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$70/hr",
    location: "Hyderabad, India"
  }
];
console.log(jobOpenings)
  return (
    <div className='parent'>
      {jobOpenings.map(function(elem){
        return <Card company={elem.companyName} post={elem.post} tag1={elem.tag1} tag2={elem.tag2} pay={elem.pay} brandLogo={elem.brandLogo} datePosted={elem.datePosted}/>
      })}
    </div>
  )
}

export default App
