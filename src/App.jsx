import React from 'react'
import Card from './components/Card'


const App = () => {
  const jobOpenings = [
  {
    brandLogo: "https://img.logo.dev/meta.com?format=jpg&token=pk_eKPMBEJGS6-NPIOs3mD8jA",
    companyName: "Meta",
    datePosted: "5 days ago",
    post: "Frontend Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$65/hour",
    location: "Menlo Park, USA"
  },
  {
    brandLogo: "https://img.logo.dev/google.com?format=jpg&token=pk_eKPMBEJGS6-NPIOs3mD8jA",
    companyName: "Google",
    datePosted: "2 days ago",
    post: "Software Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$80/hour",
    location: "Mountain View, USA"
  },
  {
    brandLogo: "https://img.logo.dev/microsoft.com?format=jpg&token=pk_eKPMBEJGS6-NPIOs3mD8jA",
    companyName: "Microsoft",
    datePosted: "1 day ago",
    post: "React Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$60/hour",
    location: "Redmond, USA"
  },
  {
    brandLogo: "https://img.logo.dev/amazon.com?format=jpg&token=pk_eKPMBEJGS6-NPIOs3mD8jA",
    companyName: "Amazon",
    datePosted: "3 days ago",
    post: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$75/hour",
    location: "Seattle, USA"
  },
  {
    brandLogo: "https://img.logo.dev/apple.com?format=jpg&token=pk_eKPMBEJGS6-NPIOs3mD8jA",
    companyName: "Apple",
    datePosted: "6 days ago",
    post: "UI Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$95/hour",
    location: "Cupertino, USA"
  },
  {
    brandLogo: "https://img.logo.dev/netflix.com?format=jpg&token=pk_eKPMBEJGS6-NPIOs3mD8jA",
    companyName: "Netflix",
    datePosted: "4 days ago",
    post: "Web Engineer",
    tag1: "Contract",
    tag2: "Senior Level",
    pay: "$110/hour",
    location: "Los Gatos, USA"
  },
  {
    brandLogo: "https://img.logo.dev/tesla.com?format=jpg&token=pk_eKPMBEJGS6-NPIOs3mD8jA",
    companyName: "Tesla",
    datePosted: "7 days ago",
    post: "Frontend Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$70/hour",
    location: "Austin, USA"
  },
  {
    brandLogo: "https://img.logo.dev/ibm.com?format=jpg&token=pk_eKPMBEJGS6-NPIOs3mD8jA",
    companyName: "IBM",
    datePosted: "8 days ago",
    post: "Full Stack Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$55/hour",
    location: "Armonk, USA"
  },
  {
    brandLogo: "https://img.logo.dev/oracle.com?format=jpg&token=pk_eKPMBEJGS6-NPIOs3mD8jA",
    companyName: "Oracle",
    datePosted: "2 days ago",
    post: "Java Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$78/hour",
    location: "Austin, USA"
  },
  {
    brandLogo: "https://img.logo.dev/adobe.com?format=jpg&token=pk_eKPMBEJGS6-NPIOs3mD8jA",
    companyName: "Adobe",
    datePosted: "3 days ago",
    post: "Frontend Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$82/hour",
    location: "San Jose, USA"
  },
  {
    brandLogo: "https://img.logo.dev/salesforce.com?format=jpg&token=pk_eKPMBEJGS6-NPIOs3mD8jA",
    companyName: "Salesforce",
    datePosted: "1 day ago",
    post: "LWC Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$85/hour",
    location: "San Francisco, USA"
  },
  {
    brandLogo: "https://img.logo.dev/uber.com?format=jpg&token=pk_eKPMBEJGS6-NPIOs3mD8jA",
    companyName: "Uber",
    datePosted: "5 days ago",
    post: "Frontend Engineer",
    tag1: "Contract",
    tag2: "Senior Level",
    pay: "$100/hour",
    location: "San Francisco, USA"
  },
  {
    brandLogo: "https://img.logo.dev/airbnb.com?format=jpg&token=pk_eKPMBEJGS6-NPIOs3mD8jA",
    companyName: "Airbnb",
    datePosted: "2 days ago",
    post: "UI Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$62/hour",
    location: "San Francisco, USA"
  },
  {
    brandLogo: "https://img.logo.dev/spotify.com?format=jpg&token=pk_eKPMBEJGS6-NPIOs3mD8jA",
    companyName: "Spotify",
    datePosted: "6 days ago",
    post: "Web Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$72/hour",
    location: "Stockholm, Sweden"
  },
  {
    brandLogo: "https://img.logo.dev/intel.com?format=jpg&token=pk_eKPMBEJGS6-NPIOs3mD8jA",
    companyName: "Intel",
    datePosted: "7 days ago",
    post: "Frontend Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$68/hour",
    location: "Santa Clara, USA"
  },
  {
    brandLogo: "https://img.logo.dev/nvidia.com?format=jpg&token=pk_eKPMBEJGS6-NPIOs3mD8jA",
    companyName: "NVIDIA",
    datePosted: "1 day ago",
    post: "UI Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$120/hour",
    location: "Santa Clara, USA"
  },
  {
    brandLogo: "https://img.logo.dev/amd.com?format=jpg&token=pk_eKPMBEJGS6-NPIOs3mD8jA",
    companyName: "AMD",
    datePosted: "3 days ago",
    post: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$70/hour",
    location: "Santa Clara, USA"
  },
  {
    brandLogo: "https://img.logo.dev/paypal.com?format=jpg&token=pk_eKPMBEJGS6-NPIOs3mD8jA",
    companyName: "PayPal",
    datePosted: "4 days ago",
    post: "React Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$76/hour",
    location: "San Jose, USA"
  },
  {
    brandLogo: "https://img.logo.dev/stripe.com?format=jpg&token=pk_eKPMBEJGS6-NPIOs3mD8jA",
    companyName: "Stripe",
    datePosted: "2 days ago",
    post: "Frontend Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$105/hour",
    location: "San Francisco, USA"
  },
  {
    brandLogo: "https://img.logo.dev/shopify.com?format=jpg&token=pk_eKPMBEJGS6-NPIOs3mD8jA",
    companyName: "Shopify",
    datePosted: "3 days ago",
    post: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$65/hour",
    location: "Ottawa, Canada"
  }
];


  return (
    <div className='parent'>
      {jobOpenings.map(function(elem, idx){
        return <div id={idx}>
          <Card company={elem.companyName} datePosted={elem.datePosted} post={elem.post} tag1={elem.tag1} brandLogo={elem.brandLogo} pay={elem.pay} tag2={elem.tag2} location = {elem.location} />
        </div>
        
      })}
      
   
    </div>
  )
}

export default App