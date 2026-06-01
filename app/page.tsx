import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Carrer from './components/Carrer';
import JobAssistProgram from './components/Job-assist';
import Why from './components/why';
import ServiceNow from './components/servicenow';
import WorkFlow from './components/workflow';
import Industry from './components/industry';
import Footer from './components/footer';
export default function Home() {
    return(
    <main>
        <Navbar/>
        <Hero/>
        <Why/>
        <ServiceNow/>
        <WorkFlow/>
        <Industry/>
        <Carrer/>
        <JobAssistProgram/>
        <Footer/>
    </main>
    );
}

